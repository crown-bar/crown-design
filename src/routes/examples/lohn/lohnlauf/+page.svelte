<script lang="ts">
	import { page } from '$app/state';
	import PageHeader from '../../_PageHeader.svelte';
	import Icon from '../../../_demo/Icon.svelte';
	import Button from '$lib/components/Button/Button.svelte';
	import Badge from '$lib/components/Badge/Badge.svelte';
	import Input from '$lib/components/Input/Input.svelte';
	import Checkbox from '$lib/components/Checkbox/Checkbox.svelte';
	import * as Select from '$lib/components/Select/index.js';
	import * as Table from '$lib/components/Table/index.js';
	import * as Menu from '$lib/components/Menu/index.js';
	import * as Sheet from '$lib/components/Sheet/index.js';
	import { NumberInput } from '$lib/components/NumberInput/index.js';
	import { FormField } from '$lib/components/FormField/index.js';
	import { EmptyState } from '$lib/components/EmptyState/index.js';
	import { ConfirmDialog } from '$lib/components/ConfirmDialog/index.js';
	import { toast } from '$lib/components/Toaster/index.js';
	import { lohn, type PayStatus } from '../_store.svelte.js';
	import { chf, hoursFmt, roleOptions } from '../../_staff.js';

	const tone = { Bezahlt: 'success', Offen: 'warning', Fehlt: 'danger' } as const;
	const statusOptions = [
		{ value: 'alle', label: 'Alle Status' },
		{ value: 'Offen', label: 'Offen' },
		{ value: 'Fehlt', label: 'Fehlt' },
		{ value: 'Bezahlt', label: 'Bezahlt' }
	];
	const roleFilterOptions = [{ value: 'alle', label: 'Alle Funktionen' }, ...roleOptions];

	let query = $state('');
	let status = $state(page.url.searchParams.get('status') ?? 'alle');
	let role = $state('alle');
	let sortKey = $state<'name' | 'hours' | 'pay'>('name');
	let sortDir = $state<'ascending' | 'descending'>('ascending');
	let selected = $state<string[]>([]);
	let confirmOpen = $state(false);
	let exporting = $state(false);
	let editId = $state<string | null>(null);
	let editHours = $state<number | null>(null);

	const rows = $derived(
		lohn.run
			.map((e) => ({ ...e, person: lohn.person(e.personId)!, pay: lohn.pay(e) }))
			.filter((r) => r.person)
			.filter((r) => status === 'alle' || r.status === status)
			.filter((r) => role === 'alle' || r.person.role === role)
			.filter((r) => r.person.name.toLowerCase().includes(query.trim().toLowerCase()))
			.sort((a, b) => {
				const va = sortKey === 'name' ? a.person.name : sortKey === 'hours' ? (a.hours ?? -1) : a.pay;
				const vb = sortKey === 'name' ? b.person.name : sortKey === 'hours' ? (b.hours ?? -1) : b.pay;
				const d = va < vb ? -1 : va > vb ? 1 : 0;
				return sortDir === 'ascending' ? d : -d;
			})
	);
	const payable = $derived(selected.filter((id) => lohn.run.find((e) => e.personId === id)?.status === 'Offen'));
	const allSelected = $derived(rows.length > 0 && rows.every((r) => selected.includes(r.personId)));
	const someSelected = $derived(!allSelected && rows.some((r) => selected.includes(r.personId)));
	const sortOf = (k: typeof sortKey) => (sortKey === k ? sortDir : 'none');
	const filtered = $derived(query !== '' || status !== 'alle' || role !== 'alle');

	function sortBy(k: typeof sortKey) {
		if (sortKey === k) sortDir = sortDir === 'ascending' ? 'descending' : 'ascending';
		else [sortKey, sortDir] = [k, 'ascending'];
	}
	function resetFilters() {
		[query, status, role] = ['', 'alle', 'alle'];
	}
	function openEdit(id: string) {
		editId = id;
		editHours = lohn.run.find((e) => e.personId === id)?.hours ?? null;
	}
	function removeEntry(id: string) {
		const name = lohn.person(id)?.name;
		const undo = lohn.remove(id);
		selected = selected.filter((x) => x !== id);
		toast({ tone: 'success', title: `${name} entfernt`, action: { label: 'Rückgängig', onClick: undo } });
	}
	function exportCsv() {
		exporting = true;
		setTimeout(() => {
			exporting = false;
			toast({ tone: 'success', title: 'Export bereit', description: `lohnlauf-2026-11.csv · ${lohn.run.length} Zeilen` });
		}, 1200);
	}
	const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
</script>

<svelte:head><title>Lohnlauf · Crown Lohn</title></svelte:head>

<div class="page">
	<PageHeader eyebrow="November 2026" title="Lohnlauf" description="Stunden prüfen, fehlende nachtragen, dann auszahlen.">
		{#snippet actions()}
			<Button variant="secondary" loading={exporting} onclick={exportCsv}>
				{#snippet iconLeft()}<Icon name="download" />{/snippet}
				CSV
			</Button>
			<Button disabled={payable.length === 0} onclick={() => (confirmOpen = true)}>
				{payable.length ? `${payable.length} auszahlen` : 'Auszahlen'}
			</Button>
		{/snippet}
	</PageHeader>

	<div class="toolbar">
		<div class="search">
			<Input type="search" bind:value={query} placeholder="Name suchen…" aria-label="Name suchen">
				{#snippet iconLeft()}<Icon name="search" />{/snippet}
			</Input>
		</div>
		<div class="filter">
			<Select.Root type="single" bind:value={status} items={statusOptions}>
				<Select.Trigger aria-label="Status"><Select.Value /></Select.Trigger>
				<Select.Content>
					{#each statusOptions as o (o.value)}<Select.Item value={o.value} label={o.label}>{o.label}</Select.Item>{/each}
				</Select.Content>
			</Select.Root>
		</div>
		<div class="filter">
			<Select.Root type="single" bind:value={role} items={roleFilterOptions}>
				<Select.Trigger aria-label="Funktion"><Select.Value /></Select.Trigger>
				<Select.Content>
					{#each roleFilterOptions as o (o.value)}<Select.Item value={o.value} label={o.label}>{o.label}</Select.Item>{/each}
				</Select.Content>
			</Select.Root>
		</div>
		{#if filtered}<Button variant="ghost" onclick={resetFilters}>Filter zurücksetzen</Button>{/if}
	</div>

	<Table.Root label="Lohnlauf November">
		<Table.Header>
			<Table.Row>
				<Table.Head style="width: 1%">
					<Checkbox aria-label="Alle auswählen" checked={allSelected} indeterminate={someSelected} onCheckedChange={(on) => (selected = on ? rows.map((r) => r.personId) : [])} />
				</Table.Head>
				<Table.Head sort={sortOf('name')} onsort={() => sortBy('name')}>Name</Table.Head>
				<Table.Head>Funktion</Table.Head>
				<Table.Head align="end">Ansatz</Table.Head>
				<Table.Head align="end" sort={sortOf('hours')} onsort={() => sortBy('hours')}>Stunden</Table.Head>
				<Table.Head align="end" sort={sortOf('pay')} onsort={() => sortBy('pay')}>Lohn CHF</Table.Head>
				<Table.Head>Status</Table.Head>
				<Table.Head style="width: 1%"><span class="sr-only">Aktionen</span></Table.Head>
			</Table.Row>
		</Table.Header>
		<Table.Body>
			{#each rows as r (r.personId)}
				{@const isSelected = selected.includes(r.personId)}
				<Table.Row selected={isSelected}>
					<Table.Cell>
						<Checkbox aria-label="{r.person.name} auswählen" checked={isSelected} onCheckedChange={(on) => (selected = on ? [...selected, r.personId] : selected.filter((x) => x !== r.personId))} />
					</Table.Cell>
					<Table.Cell>{r.person.name}</Table.Cell>
					<Table.Cell muted>{r.person.role}</Table.Cell>
					<Table.Cell numeric muted>{chf.format(r.person.rate)}</Table.Cell>
					<Table.Cell numeric>{r.hours === null ? '—' : hoursFmt.format(r.hours)}</Table.Cell>
					<Table.Cell numeric>{r.hours === null ? '—' : chf.format(r.pay)}</Table.Cell>
					<Table.Cell><Badge tone={tone[r.status as PayStatus]}>{r.status}</Badge></Table.Cell>
					<Table.Cell>
						<Menu.Root>
							<Menu.Trigger>
								{#snippet child({ props })}
									<button {...props} class="row-action" aria-label="Aktionen für {r.person.name}"><Icon name="more" /></button>
								{/snippet}
							</Menu.Trigger>
							<Menu.Content align="end">
								<Menu.Item onSelect={() => openEdit(r.personId)} disabled={r.status === 'Bezahlt'}>
									{#snippet icon()}<Icon name="clock" />{/snippet}
									{r.hours === null ? 'Stunden nachtragen' : 'Stunden ändern'}
								</Menu.Item>
								<Menu.Separator />
								<Menu.Item danger onSelect={() => removeEntry(r.personId)}>
									{#snippet icon()}<Icon name="trash" />{/snippet}
									Aus Lohnlauf entfernen
								</Menu.Item>
							</Menu.Content>
						</Menu.Root>
					</Table.Cell>
				</Table.Row>
			{:else}
				<tr>
					<td colspan="8">
						<EmptyState title="Keine Treffer" description="Niemand passt zu Suche und Filtern.">
							{#snippet action()}<Button size="sm" variant="secondary" onclick={resetFilters}>Filter zurücksetzen</Button>{/snippet}
						</EmptyState>
					</td>
				</tr>
			{/each}
		</Table.Body>
		{#if rows.length}
			<Table.Footer>
				<Table.Row>
					<Table.Cell></Table.Cell>
					<Table.Cell colspan={3}>Total ({rows.length})</Table.Cell>
					<Table.Cell numeric>{hoursFmt.format(rows.reduce((s, r) => s + (r.hours ?? 0), 0))}</Table.Cell>
					<Table.Cell numeric>{chf.format(rows.reduce((s, r) => s + r.pay, 0))}</Table.Cell>
					<Table.Cell colspan={2}></Table.Cell>
				</Table.Row>
			</Table.Footer>
		{/if}
	</Table.Root>
</div>

<Sheet.Root open={editId !== null} onOpenChange={(o) => !o && (editId = null)}>
	<Sheet.Content side="right" eyebrow="Stunden November" title={editId ? (lohn.person(editId)?.name ?? '') : ''}>
		<FormField label="Stunden" description="Pfeiltasten ±0.25 h, mit Shift ±2.5 h.">
			{#snippet children(field)}<NumberInput {...field} unit="h" step={0.25} min={0} max={300} bind:value={editHours} />{/snippet}
		</FormField>
		{#snippet footer()}
			<Button variant="ghost" onclick={() => (editId = null)}>Abbrechen</Button>
			<Button
				onclick={() => {
					if (editId) lohn.setHours(editId, editHours);
					editId = null;
					toast({ tone: 'success', title: 'Stunden gespeichert' });
				}}>Speichern</Button
			>
		{/snippet}
	</Sheet.Content>
</Sheet.Root>

<ConfirmDialog
	bind:open={confirmOpen}
	title="{payable.length} Löhne auszahlen?"
	description="Die Abrechnungen gehen per E-Mail an die ausgewählten Personen. Das lässt sich nicht rückgängig machen."
	confirmLabel="Auszahlen"
	onConfirm={async () => {
		await wait(1000);
		const n = payable.length;
		lohn.markPaid(payable);
		selected = [];
		toast({ tone: 'success', title: `${n} Löhne ausbezahlt` });
	}}
/>

<style>
	.page {
		display: flex;
		flex-direction: column;
		gap: var(--space-6);
		max-width: var(--container-max);
		margin: 0 auto;
	}

	.toolbar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-2);
	}

	.search {
		flex: 1 1 240px;
		max-width: 320px;
	}

	.filter {
		flex: 0 1 190px;
	}

	.row-action {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: var(--control-height-sm);
		height: var(--control-height-sm);
		padding: 0;
		background: transparent;
		border: none;
		border-radius: var(--radius-sm);
		color: var(--text-secondary);
		cursor: pointer;

		&:focus-visible {
			outline: var(--border-thick) solid var(--focus-ring);
			outline-offset: 2px;
		}
	}

	@media (hover: hover) {
		.row-action:hover {
			background: var(--surface-hover);
			color: var(--text-primary);
		}
	}

	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
</style>
