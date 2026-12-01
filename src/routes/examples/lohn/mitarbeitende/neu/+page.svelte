<script lang="ts">
	import { goto } from '$app/navigation';
	import { tick } from 'svelte';
	import PageHeader from '../../../_PageHeader.svelte';
	import Icon from '../../../../_demo/Icon.svelte';
	import Button from '$lib/components/Button/Button.svelte';
	import Input from '$lib/components/Input/Input.svelte';
	import Checkbox from '$lib/components/Checkbox/Checkbox.svelte';
	import Label from '$lib/components/Label/Label.svelte';
	import Combobox from '$lib/components/Combobox/Combobox.svelte';
	import DatePicker from '$lib/components/DatePicker/DatePicker.svelte';
	import * as RadioGroup from '$lib/components/RadioGroup/index.js';
	import * as Select from '$lib/components/Select/index.js';
	import { FormField } from '$lib/components/FormField/index.js';
	import { NumberInput, type NumberInputIssue } from '$lib/components/NumberInput/index.js';
	import { toast } from '$lib/components/Toaster/index.js';
	import { focusFirstInvalid } from '$lib/utils/forms.js';
	import type { CalendarDate } from '@internationalized/date';
	import { lohn } from '../../_store.svelte.js';
	import { roleOptions, locationOptions, type Contract, type Role } from '../../../_staff.js';

	let name = $state('');
	let email = $state('');
	let rate = $state<number | null>(null);
	let rateIssue = $state<NumberInputIssue | null>(null);
	let role = $state('');
	let contract = $state('');
	let startDate = $state<CalendarDate | undefined>();
	let locations = $state<string[]>(['Rapperswil']);
	let agreed = $state(false);
	let submitted = $state(false);
	let saving = $state(false);

	const errors = $derived({
		name: submitted && !name.trim() ? 'Name fehlt.' : undefined,
		email: submitted && email && !/^\S+@\S+\.\S+$/.test(email) ? 'Keine gültige E-Mail-Adresse.' : undefined,
		rate:
			rateIssue === 'unreadable'
				? 'Keine gültige Zahl — z. B. 28.50.'
				: rateIssue === 'below-min'
					? 'Mindestens CHF 24.'
					: rateIssue === 'above-max'
						? 'Höchstens CHF 200 — stimmt der Betrag?'
						: submitted && rate === null
							? 'Stundenlohn fehlt — in CHF, z. B. 28.50.'
							: undefined,
		role: submitted && !role ? 'Bitte eine Funktion wählen.' : undefined,
		contract: submitted && !contract ? 'Bitte eine Anstellungsart wählen.' : undefined,
		startDate: submitted && !startDate ? 'Eintrittsdatum fehlt.' : undefined,
		agreed: submitted && !agreed ? 'Bitte bestätigen, um zu speichern.' : undefined
	});

	async function save(e: SubmitEvent) {
		e.preventDefault();
		submitted = true;
		if (Object.values(errors).some(Boolean)) {
			await tick();
			focusFirstInvalid();
			return;
		}
		saving = true;
		await new Promise((r) => setTimeout(r, 900));
		lohn.addPerson({
			name: name.trim(),
			email: email || `${name.trim().split(' ')[0].toLowerCase()}@crown.example`,
			phone: '',
			rate: rate!,
			role: role as Role,
			contract: contract as Contract,
			since: startDate!.toString(),
			active: true,
			locations
		});
		toast({ tone: 'success', title: `${name.trim()} erfasst`, description: 'Im Lohnlauf November mit fehlendem Stundenzettel.' });
		goto('/examples/lohn/mitarbeitende');
	}
</script>

<svelte:head><title>Person erfassen · Crown Lohn</title></svelte:head>

<div class="page">
	<PageHeader eyebrow="Mitarbeitende" title="Person erfassen" description="Pflichtfelder sind markiert. Fehler erscheinen beim Speichern; der Fokus springt zum ersten.">
		{#snippet before()}
			<a class="back" href="/examples/lohn/mitarbeitende"><Icon name="back" /> Mitarbeitende</a>
		{/snippet}
	</PageHeader>

	<form class="form" onsubmit={save} novalidate>
		<fieldset>
			<legend>Person</legend>
			<FormField label="Name" required error={errors.name}>
				{#snippet children(field)}<Input {...field} bind:value={name} autocomplete="name" />{/snippet}
			</FormField>
			<FormField label="E-Mail" description="Für die Lohnabrechnung." error={errors.email}>
				{#snippet children(field)}<Input {...field} type="email" bind:value={email} autocomplete="email" />{/snippet}
			</FormField>
		</fieldset>

		<fieldset>
			<legend>Anstellung</legend>
			<FormField label="Funktion" required error={errors.role}>
				{#snippet children(field)}
					<Select.Root type="single" bind:value={role} items={roleOptions}>
						<Select.Trigger {...field}><Select.Value placeholder="Funktion wählen" /></Select.Trigger>
						<Select.Content>
							{#each roleOptions as o (o.value)}<Select.Item value={o.value} label={o.label}>{o.label}</Select.Item>{/each}
						</Select.Content>
					</Select.Root>
				{/snippet}
			</FormField>
			<FormField label="Anstellungsart" group required error={errors.contract}>
				{#snippet children(field)}
					<RadioGroup.Root bind:value={contract} aria-describedby={field['aria-describedby']}>
						{#each ['Festanstellung', 'Stundenlohn', 'Aushilfe'] as v (v)}
							<div class="pair">
								<RadioGroup.Item value={v} id="contract-{v}" invalid={field.invalid} />
								<Label for="contract-{v}">{v}</Label>
							</div>
						{/each}
					</RadioGroup.Root>
				{/snippet}
			</FormField>
			<FormField label="Stundenlohn" description="Brutto, ohne Ferienzuschlag. Zwischen CHF 24 und 200." required error={errors.rate}>
				{#snippet children(field)}<NumberInput {...field} currency="CHF" min={24} max={200} bind:value={rate} bind:issue={rateIssue} showIssue={false} placeholder="0.00" />{/snippet}
			</FormField>
			<FormField label="Eintrittsdatum" required error={errors.startDate}>
				{#snippet children(field)}<DatePicker {...field} bind:value={startDate} />{/snippet}
			</FormField>
			<FormField label="Arbeitsorte">
				{#snippet children(field)}<Combobox {...field} type="multiple" bind:value={locations} options={locationOptions} />{/snippet}
			</FormField>
		</fieldset>

		<FormField label="Angaben geprüft" inline required error={errors.agreed}>
			{#snippet children(field)}<Checkbox {...field} bind:checked={agreed} />{/snippet}
		</FormField>

		<div class="actions">
			<Button type="submit" loading={saving}>Speichern</Button>
			<Button variant="ghost" href="/examples/lohn/mitarbeitende">Abbrechen</Button>
		</div>
	</form>
</div>

<style>
	.page {
		display: flex;
		flex-direction: column;
		gap: var(--space-8);
		max-width: 560px;
	}

	.back {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		width: fit-content;
		font-size: var(--size-sm);
		color: var(--text-secondary);
		text-decoration: none;

		&:focus-visible {
			outline: var(--border-thick) solid var(--focus-ring);
			outline-offset: 2px;
		}
	}

	@media (hover: hover) {
		.back:hover {
			color: var(--text-primary);
		}
	}

	.form {
		display: flex;
		flex-direction: column;
		gap: var(--space-8);
	}

	fieldset {
		display: flex;
		flex-direction: column;
		gap: var(--space-5);
		margin: 0;
		padding: 0;
		border: none;
	}

	legend {
		margin-bottom: var(--space-5);
		padding: 0;
		font-size: var(--size-md);
		font-weight: var(--weight-semibold);
	}

	.pair {
		display: flex;
		align-items: center;
		gap: var(--space-2);
	}

	.actions {
		display: flex;
		gap: var(--space-2);
	}
</style>
