<script lang="ts">
	import DocsPage from '../../../_demo/DocsPage.svelte';
	import DemoSection from '../../../_demo/DemoSection.svelte';
	import Button from '$lib/components/Button/Button.svelte';
	import Badge from '$lib/components/Badge/Badge.svelte';
	import Checkbox from '$lib/components/Checkbox/Checkbox.svelte';
	import Switch from '$lib/components/Switch/Switch.svelte';
	import Label from '$lib/components/Label/Label.svelte';
	import * as Table from '$lib/components/Table/index.js';
	import { EmptyState } from '$lib/components/EmptyState/index.js';

	type Row = { name: string; role: string; hours: number; pay: number; status: 'Bezahlt' | 'Offen' | 'Fehlt' };
	const rows: Row[] = [
		{ name: 'Lea Meier', role: 'Bar', hours: 42.5, pay: 1253.75, status: 'Bezahlt' },
		{ name: 'Jonas Keller', role: 'Service', hours: 18, pay: 486, status: 'Offen' },
		{ name: 'Sara Brunner', role: 'Catering', hours: 31.25, pay: 906.25, status: 'Fehlt' },
		{ name: 'Nico Frei', role: 'Bar', hours: 12, pay: 342, status: 'Offen' },
		{ name: 'Mia Huber', role: 'Service', hours: 26.5, pay: 728.75, status: 'Bezahlt' }
	];
	const tone = { Bezahlt: 'success', Offen: 'warning', Fehlt: 'danger' } as const;
	const chf = new Intl.NumberFormat('de-CH', { minimumFractionDigits: 2 });

	let sortKey = $state<'name' | 'hours' | 'pay'>('pay');
	let sortDir = $state<'ascending' | 'descending'>('descending');
	const sorted = $derived(
		[...rows].sort((a, b) => {
			const d = a[sortKey] < b[sortKey] ? -1 : a[sortKey] > b[sortKey] ? 1 : 0;
			return sortDir === 'ascending' ? d : -d;
		})
	);
	function sortBy(k: typeof sortKey) {
		if (sortKey === k) sortDir = sortDir === 'ascending' ? 'descending' : 'ascending';
		else {
			sortKey = k;
			sortDir = 'ascending';
		}
	}
	const sortOf = (k: typeof sortKey) => (sortKey === k ? sortDir : 'none');

	let selected = $state<string[]>(['Jonas Keller']);
	const allSelected = $derived(selected.length === rows.length);
	const someSelected = $derived(selected.length > 0 && !allSelected);
	function toggle(name: string, on: boolean) {
		selected = on ? [...selected, name] : selected.filter((n) => n !== name);
	}

	let narrow = $state(true);
	let empty = $state(true);

	const events = Array.from({ length: 16 }, (_, i) => ({
		date: `${String(i + 1).padStart(2, '0')}.11.2026`,
		title: ['Firmenapéro', 'Hochzeit', 'Geburtstag', 'Barabend'][i % 4],
		guests: 40 + ((i * 17) % 90),
		revenue: 1800 + ((i * 731) % 5200)
	}));
</script>

<DocsPage
	eyebrow="Komponenten"
	title="Tabelle"
	lead="Semantische Tabelle mit Sortierung, Auswahl, Summenzeile und zwei Dichten. Zahlen rechtsbündig in Tabellenziffern. Auf schmalem Platz scrollt sie seitlich oder stapelt sich."
	sections={[
		{ id: 'sortable', label: 'Sortieren & Auswahl' },
		{ id: 'sticky', label: 'Kompakt & Sticky' },
		{ id: 'stack', label: 'Stapeln' },
		{ id: 'empty', label: 'Leer' }
	]}
>
	<DemoSection id="sortable" title="Sortieren & Auswahl" description="Klick auf die Spaltenköpfe sortiert. Ausgewählt: {selected.length ? selected.join(', ') : 'niemand'}.">
		<Table.Root label="Lohnlauf November">
			<Table.Header>
				<Table.Row>
					<Table.Head style="width: 1%">
						<Checkbox
							aria-label="Alle auswählen"
							checked={allSelected}
							indeterminate={someSelected}
							onCheckedChange={(on) => (selected = on ? rows.map((r) => r.name) : [])}
						/>
					</Table.Head>
					<Table.Head sort={sortOf('name')} onsort={() => sortBy('name')}>Name</Table.Head>
					<Table.Head>Funktion</Table.Head>
					<Table.Head align="end" sort={sortOf('hours')} onsort={() => sortBy('hours')}>Stunden</Table.Head>
					<Table.Head align="end" sort={sortOf('pay')} onsort={() => sortBy('pay')}>Lohn CHF</Table.Head>
					<Table.Head>Status</Table.Head>
				</Table.Row>
			</Table.Header>
			<Table.Body>
				{#each sorted as r (r.name)}
					{@const isSelected = selected.includes(r.name)}
					<Table.Row selected={isSelected}>
						<Table.Cell>
							<Checkbox aria-label="{r.name} auswählen" checked={isSelected} onCheckedChange={(on) => toggle(r.name, on)} />
						</Table.Cell>
						<Table.Cell>{r.name}</Table.Cell>
						<Table.Cell muted>{r.role}</Table.Cell>
						<Table.Cell numeric>{r.hours.toFixed(2)}</Table.Cell>
						<Table.Cell numeric>{chf.format(r.pay)}</Table.Cell>
						<Table.Cell><Badge tone={tone[r.status]}>{r.status}</Badge></Table.Cell>
					</Table.Row>
				{/each}
			</Table.Body>
			<Table.Footer>
				<Table.Row>
					<Table.Cell></Table.Cell>
					<Table.Cell colspan={2}>Total</Table.Cell>
					<Table.Cell numeric>{rows.reduce((s, r) => s + r.hours, 0).toFixed(2)}</Table.Cell>
					<Table.Cell numeric>{chf.format(rows.reduce((s, r) => s + r.pay, 0))}</Table.Cell>
					<Table.Cell></Table.Cell>
				</Table.Row>
			</Table.Footer>
		</Table.Root>
	</DemoSection>

	<DemoSection id="sticky" title="Kompakt & Sticky" description="density=compact (36px) für dichte Daten, stickyHeader hält den Kopf beim Scrollen.">
		<Table.Root density="compact" stickyHeader wrapperClass="demo-table-scroll" label="Events November">
			<Table.Header>
				<Table.Row>
					<Table.Head>Datum</Table.Head>
					<Table.Head>Event</Table.Head>
					<Table.Head align="end">Gäste</Table.Head>
					<Table.Head align="end">Umsatz CHF</Table.Head>
				</Table.Row>
			</Table.Header>
			<Table.Body>
				{#each events as e (e.date)}
					<Table.Row>
						<Table.Cell muted>{e.date}</Table.Cell>
						<Table.Cell>{e.title}</Table.Cell>
						<Table.Cell numeric>{e.guests}</Table.Cell>
						<Table.Cell numeric>{chf.format(e.revenue)}</Table.Cell>
					</Table.Row>
				{/each}
			</Table.Body>
		</Table.Root>
	</DemoSection>

	<DemoSection id="stack" title="Stapeln" description="Mit stack wird jede Zeile unter 30rem Containerbreite zu einem Block: die primary-Zelle als Titel, die übrigen als Label/Wert. Gemessen wird der Container, nicht das Fenster.">
		<div class="toggle">
			<Switch id="narrow" bind:checked={narrow} />
			<Label for="narrow" size="sm">Schmaler Container (360px)</Label>
		</div>
		<div class="frame" style:max-width={narrow ? '360px' : undefined}>
			<Table.Root stack label="Lohnlauf, gestapelt">
				<Table.Header>
					<Table.Row>
						<Table.Head>Name</Table.Head>
						<Table.Head>Funktion</Table.Head>
						<Table.Head align="end">Stunden</Table.Head>
						<Table.Head>Status</Table.Head>
					</Table.Row>
				</Table.Header>
				<Table.Body>
					{#each rows.slice(0, 3) as r (r.name)}
						<Table.Row>
							<Table.Cell primary>{r.name}</Table.Cell>
							<Table.Cell muted label="Funktion">{r.role}</Table.Cell>
							<Table.Cell numeric label="Stunden">{r.hours.toFixed(2)}</Table.Cell>
							<Table.Cell label="Status"><Badge tone={tone[r.status]}>{r.status}</Badge></Table.Cell>
						</Table.Row>
					{/each}
				</Table.Body>
			</Table.Root>
		</div>
	</DemoSection>

	<DemoSection id="empty" title="Leer" description="EmptyState in einer Zeile über alle Spalten.">
		<div class="toggle">
			<Switch id="empty" bind:checked={empty} />
			<Label for="empty" size="sm">Keine Daten</Label>
		</div>
		<Table.Root label="Events Dezember">
			<Table.Header>
				<Table.Row>
					<Table.Head>Event</Table.Head>
					<Table.Head>Datum</Table.Head>
					<Table.Head align="end">Gäste</Table.Head>
				</Table.Row>
			</Table.Header>
			<Table.Body>
				{#if empty}
					<tr>
						<td colspan="3">
							<EmptyState title="Keine Events im Dezember" description="Neue Anfragen erscheinen hier, sobald sie bestätigt sind.">
								{#snippet action()}<Button size="sm" variant="secondary" onclick={() => (empty = false)}>Beispieldaten laden</Button>{/snippet}
							</EmptyState>
						</td>
					</tr>
				{:else}
					{#each events.slice(0, 3) as e (e.date)}
						<Table.Row>
							<Table.Cell>{e.title}</Table.Cell>
							<Table.Cell muted>{e.date}</Table.Cell>
							<Table.Cell numeric>{e.guests}</Table.Cell>
						</Table.Row>
					{/each}
				{/if}
			</Table.Body>
		</Table.Root>
	</DemoSection>
</DocsPage>

<style>
	:global(.demo-table-scroll) {
		max-height: 280px;
	}

	.toggle {
		display: flex;
		align-items: center;
		gap: var(--space-2);
	}

	.frame {
		padding: var(--space-3);
		border: var(--border-hairline) dashed var(--border-default);
		border-radius: var(--radius-md);
	}
</style>
