<script lang="ts">
	import PageHeader from '../_PageHeader.svelte';
	import Icon from '../../_demo/Icon.svelte';
	import Button from '$lib/components/Button/Button.svelte';
	import Badge from '$lib/components/Badge/Badge.svelte';
	import Alert from '$lib/components/Alert/Alert.svelte';
	import Card from '$lib/components/Card/Card.svelte';
	import Progress from '$lib/components/Progress/Progress.svelte';
	import Avatar from '$lib/components/Avatar/Avatar.svelte';
	import * as SplitPanel from '$lib/components/SplitPanel/index.js';
	import * as Table from '$lib/components/Table/index.js';
	import { ConfirmDialog } from '$lib/components/ConfirmDialog/index.js';
	import { toast } from '$lib/components/Toaster/index.js';
	import { lohn, pastRuns } from './_store.svelte.js';
	import { chf, hoursFmt } from '../_staff.js';

	let confirmOpen = $state(false);
	const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

	const submitted = $derived(lohn.run.filter((e) => e.hours !== null).length);
	const ready = $derived(lohn.run.filter((e) => e.status === 'Offen'));
	const paid = $derived(lohn.run.filter((e) => e.status === 'Bezahlt').length);
	const readyTotal = $derived(ready.reduce((s, e) => s + lohn.pay(e), 0));
	const topEarners = $derived(
		[...lohn.run]
			.filter((e) => e.hours !== null)
			.sort((a, b) => (b.hours ?? 0) - (a.hours ?? 0))
			.slice(0, 4)
	);
</script>

<svelte:head><title>Übersicht · Crown Lohn</title></svelte:head>

<div class="page">
	<PageHeader eyebrow="November 2026" title="Übersicht" description="Lohnperiode 1.–30. November, Auszahlung am 25.">
		{#snippet actions()}
			<Button variant="secondary" href="/examples/lohn/mitarbeitende/neu">
				{#snippet iconLeft()}<Icon name="plus" />{/snippet}
				Person erfassen
			</Button>
		{/snippet}
	</PageHeader>

	{#if lohn.missing.length}
		<Alert tone="warning" title="{lohn.missing.length} Stundenzettel fehlen">
			{#snippet icon()}<Icon name="alert" />{/snippet}
			{#snippet action()}<Button size="sm" variant="secondary" href="/examples/lohn/lohnlauf?status=Fehlt">Fehlende ansehen</Button>{/snippet}
			{lohn.missing.map((e) => lohn.person(e.personId)?.name).join(', ')} — ohne Stunden wird kein Lohn berechnet.
		</Alert>
	{/if}

	<SplitPanel.Root ratio="1.15fr 0.85fr">
		<SplitPanel.Pane>
			<p class="crown-eyebrow">Lohnlauf November</p>
			<p class="hero-value"><span class="hero-currency">CHF</span> {chf.format(lohn.total)}</p>
			<p class="hero-text">
				{hoursFmt.format(lohn.totalHours)} Stunden von {lohn.run.length} Personen. {ready.length} bereit zur Auszahlung,
				{paid} bereits bezahlt.
			</p>
			<div class="hero-actions">
				<Button disabled={ready.length === 0} onclick={() => (confirmOpen = true)}>
					{ready.length ? `${ready.length} auszahlen` : 'Alles ausbezahlt'}
				</Button>
				<Button variant="secondary" href="/examples/lohn/lohnlauf">Lohnlauf öffnen</Button>
			</div>
		</SplitPanel.Pane>
		<SplitPanel.Pane tone="secondary">
			<p class="crown-eyebrow">Fortschritt</p>
			<div class="progress-list">
				<Progress value={submitted} max={lohn.run.length} label="Stundenzettel eingereicht" showValue tone={submitted === lohn.run.length ? 'success' : 'warning'} />
				<Progress value={paid} max={lohn.run.length} label="Ausbezahlt" showValue tone="success" />
			</div>
			<p class="crown-eyebrow most">Meiste Stunden</p>
			<ul class="people">
				{#each topEarners as e (e.personId)}
					{@const person = lohn.person(e.personId)}
					{#if person}
						<li>
							<Avatar name={person.name} size={28} shape="circle" />
							<span class="people-name">{person.name}</span>
							<span class="people-hours">{hoursFmt.format(e.hours ?? 0)} h</span>
						</li>
					{/if}
				{/each}
			</ul>
		</SplitPanel.Pane>
	</SplitPanel.Root>

	<div class="stats">
		<Card variant="flat" eyebrow="Mitarbeitende" title="{lohn.staff.filter((p) => p.active).length} aktiv">
			{lohn.staff.filter((p) => p.contract === 'Festanstellung').length} fest, {lohn.staff.filter((p) => p.contract !== 'Festanstellung').length} im Stundenlohn oder als Aushilfe.
		</Card>
		<Card variant="flat" eyebrow="Ø Stundenlohn" title="CHF {chf.format(lohn.staff.reduce((s, p) => s + p.rate, 0) / lohn.staff.length)}">
			Brutto, ohne Ferienzuschlag von 8.33 %.
		</Card>
		<Card variant="flat" eyebrow="Nächste Auszahlung" title="25. November">
			Export an die Bank bis 23. November, 12:00.
		</Card>
	</div>

	<section class="section" aria-labelledby="past-title">
		<h2 id="past-title">Frühere Lohnläufe</h2>
		<Table.Root label="Frühere Lohnläufe" stack>
			<Table.Header>
				<Table.Row>
					<Table.Head>Monat</Table.Head>
					<Table.Head align="end">Personen</Table.Head>
					<Table.Head align="end">Stunden</Table.Head>
					<Table.Head align="end">Total CHF</Table.Head>
					<Table.Head>Status</Table.Head>
				</Table.Row>
			</Table.Header>
			<Table.Body>
				{#each pastRuns as r (r.month)}
					<Table.Row>
						<Table.Cell primary>{r.month}</Table.Cell>
						<Table.Cell numeric label="Personen">{r.people}</Table.Cell>
						<Table.Cell numeric label="Stunden">{hoursFmt.format(r.hours)}</Table.Cell>
						<Table.Cell numeric label="Total CHF">{chf.format(r.total)}</Table.Cell>
						<Table.Cell label="Status"><Badge tone="success" variant="outline">Bezahlt {r.paidOn}</Badge></Table.Cell>
					</Table.Row>
				{/each}
			</Table.Body>
		</Table.Root>
	</section>
</div>

<ConfirmDialog
	bind:open={confirmOpen}
	title="{ready.length} Löhne auszahlen?"
	description="CHF {chf.format(readyTotal)} gehen an die Bank, die Lohnabrechnungen per E-Mail an {ready.length} Personen. Das lässt sich nicht rückgängig machen."
	confirmLabel="Auszahlen"
	onConfirm={async () => {
		await wait(1200);
		const n = ready.length;
		lohn.markPaid(ready.map((e) => e.personId));
		toast({ tone: 'success', title: `${n} Löhne ausbezahlt`, description: 'Die Abrechnungen sind verschickt.' });
	}}
/>

<style>
	.page {
		display: flex;
		flex-direction: column;
		gap: var(--space-8);
		max-width: var(--container-max);
		margin: 0 auto;
	}

	.hero-value {
		display: flex;
		align-items: baseline;
		gap: var(--space-2);
		margin: var(--space-3) 0 0;
		font-family: var(--font-serif);
		font-weight: var(--weight-black);
		font-size: clamp(var(--size-display-md), 6vw, var(--size-display-lg));
		line-height: 1;
		letter-spacing: var(--tracking-display);
		font-variant-numeric: tabular-nums;
	}

	.hero-currency {
		font-family: var(--font-sans);
		font-weight: var(--weight-medium);
		font-size: var(--size-lg);
		letter-spacing: 0;
		color: var(--text-secondary);
	}

	.hero-text {
		max-width: 40ch;
		margin: var(--space-4) 0 var(--space-6);
		font-size: var(--size-sm);
		line-height: var(--leading-normal);
		color: var(--text-secondary);
	}

	.hero-actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
	}

	.progress-list {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
		margin-top: var(--space-4);
	}

	.most {
		margin-top: var(--space-6);
	}

	.people {
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
		margin: var(--space-3) 0 0;
		padding: 0;
		list-style: none;

		& li {
			display: flex;
			align-items: center;
			gap: var(--space-3);
			font-size: var(--size-sm);
		}
	}

	.people-name {
		flex: 1;
	}

	.people-hours {
		font-variant-numeric: tabular-nums;
		color: var(--text-secondary);
	}

	.stats {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr));
		gap: var(--space-4);
	}

	.section {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);

		& h2 {
			margin: 0;
			font-size: var(--size-lg);
			font-weight: var(--weight-semibold);
		}
	}
</style>
