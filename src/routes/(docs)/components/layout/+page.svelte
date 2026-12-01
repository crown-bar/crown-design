<script lang="ts">
	import DocsPage from '../../../_demo/DocsPage.svelte';
	import DemoSection from '../../../_demo/DemoSection.svelte';
	import Specimens from '../../../_demo/Specimens.svelte';
	import Specimen from '../../../_demo/Specimen.svelte';
	import Icon from '../../../_demo/Icon.svelte';
	import Button from '$lib/components/Button/Button.svelte';
	import Badge from '$lib/components/Badge/Badge.svelte';
	import Switch from '$lib/components/Switch/Switch.svelte';
	import Label from '$lib/components/Label/Label.svelte';
	import Card from '$lib/components/Card/Card.svelte';
	import { EmptyState } from '$lib/components/EmptyState/index.js';
	import * as Accordion from '$lib/components/Accordion/index.js';
	import * as SplitPanel from '$lib/components/SplitPanel/index.js';

	let photo = $state(false);
</script>

<DocsPage
	eyebrow="Komponenten"
	title="Layout"
	lead="Flächen, die Inhalt gruppieren. Haarlinien statt Schatten; erhöht nur, was sich vom Hintergrund lösen muss."
	sections={[
		{ id: 'card', label: 'Card' },
		{ id: 'split-panel', label: 'SplitPanel' },
		{ id: 'accordion', label: 'Accordion' },
		{ id: 'empty-state', label: 'EmptyState' }
	]}
>
	<DemoSection id="card" title="Card" description="outline als Standard, flat auf Flächen, elevated über Bildern.">
		<div class="photo-toggle">
			<Switch id="photo-toggle" bind:checked={photo} />
			<Label for="photo-toggle" size="sm">Über einem Foto zeigen</Label>
		</div>
		<div class="backdrop" data-photo={photo ? true : undefined}>
			<div class="cards">
				<Card headingLevel={3} eyebrow="Event" title="Hochzeit Keller">86 Gäste · Samstag 18:00 · Seeterrasse</Card>
				<Card headingLevel={3} variant="flat" eyebrow="Heute" title="Service-Notiz">Ab 21:00 auf die Winterkarte wechseln.</Card>
				<Card headingLevel={3} variant="elevated" eyebrow="Lohn" title="Export Oktober">Alle 12 Datensätze geprüft.</Card>
				<Card headingLevel={3} eyebrow="Catering" title="Jubiläum Burkhalter">
					120 Gäste · Sonntag 12:00 · Bar &amp; Canapés
					{#snippet footer()}
						<Button variant="ghost" size="sm">Ablehnen</Button>
						<Button size="sm">Bestätigen</Button>
					{/snippet}
				</Card>
			</div>
		</div>
	</DemoSection>

	<DemoSection id="split-panel" title="SplitPanel" description="Zwei Spalten mit gemeinsamer Kontur, für Übersichten. Stapelt sich auf schmalen Flächen.">
		<SplitPanel.Root ratio="1.08fr 0.92fr">
			<SplitPanel.Pane>
				<p class="crown-eyebrow">Juni 2026 · Übersicht</p>
				<div class="stat">
					<span class="stat-value">14</span>
					<span class="stat-unit">Events</span>
				</div>
				<p class="panel-text">Drei mehr als im Vormonat. 612 Stunden an 9 Events, ein Lohnlauf über CHF 38’400 wartet auf Freigabe.</p>
				<div class="panel-actions">
					<Button>Lohnlauf freigeben</Button>
					<Button variant="secondary">Neues Event</Button>
				</div>
			</SplitPanel.Pane>
			<SplitPanel.Pane tone="secondary">
				<div class="panel-row">
					<p class="crown-eyebrow">Nächstes Event</p>
					<Badge tone="success" dot>Bestätigt</Badge>
				</div>
				<p class="panel-title">ENTRA — Open Air</p>
				<ul class="details">
					<li><Icon name="calendar" /> Sa 21. Juni · 16:00 – 02:00</li>
					<li><Icon name="pin" /> Seequai, Rapperswil</li>
					<li><Icon name="users" /> <span><strong>10</strong> von 12 besetzt</span></li>
				</ul>
			</SplitPanel.Pane>
		</SplitPanel.Root>
	</DemoSection>

	<DemoSection id="accordion" title="Accordion" description="Für Nachschlage-Inhalte, die nicht alle gleichzeitig gebraucht werden.">
		<Specimens min="320px">
			<Specimen label="single" stretch>
				<Accordion.Root type="single">
					<Accordion.Item value="swap">
						<Accordion.Trigger>Schichttausch</Accordion.Trigger>
						<Accordion.Content>Ein Tausch muss mindestens 24 Stunden vor Schichtbeginn von der Leitung bewilligt werden.</Accordion.Content>
					</Accordion.Item>
					<Accordion.Item value="tips">
						<Accordion.Trigger>Trinkgeld &amp; Service</Accordion.Trigger>
						<Accordion.Content>Trinkgeld wird wöchentlich gesammelt und gleichmässig auf Service und Bar verteilt.</Accordion.Content>
					</Accordion.Item>
					<Accordion.Item value="dress">
						<Accordion.Trigger>Kleidung</Accordion.Trigger>
						<Accordion.Content>Schwarz in Schwarz. Schürzen für Bar und Küche werden gestellt.</Accordion.Content>
					</Accordion.Item>
				</Accordion.Root>
			</Specimen>
			<Specimen label="multiple" stretch>
				<Accordion.Root type="multiple" value={['deposit']}>
					<Accordion.Item value="deposit">
						<Accordion.Trigger>Anzahlung &amp; Annullierung</Accordion.Trigger>
						<Accordion.Content>Mit 30 % Anzahlung ist das Datum reserviert; bis 14 Tage vorher rückerstattbar.</Accordion.Content>
					</Accordion.Item>
					<Accordion.Item value="menu">
						<Accordion.Trigger>Menü anpassen</Accordion.Trigger>
						<Accordion.Content>Cocktail- und Canapé-Menüs werden an der Degustation abgestimmt.</Accordion.Content>
					</Accordion.Item>
				</Accordion.Root>
			</Specimen>
		</Specimens>
	</DemoSection>

	<DemoSection id="empty-state" title="EmptyState" description="Sagt, was fehlt, warum, und was der nächste Schritt ist.">
		<Specimens min="320px">
			<Specimen label="inline · icon + action">
				<EmptyState title="Noch keine Stunden erfasst" description="Sobald Mitarbeitende Stunden für November eintragen, erscheinen sie hier.">
					{#snippet icon()}<Icon name="clock" size={20} />{/snippet}
					{#snippet action()}<Button size="sm">Stunden erfassen</Button>{/snippet}
				</EmptyState>
			</Specimen>
			<Specimen label="size=page">
				<EmptyState size="page" title="Keine Events im Dezember" description="Neue Anfragen erscheinen hier, sobald sie bestätigt sind.">
					{#snippet icon()}<Icon name="glass" size={24} />{/snippet}
					{#snippet action()}<Button size="sm" variant="secondary" href="/examples/events">Zu den Events</Button>{/snippet}
				</EmptyState>
			</Specimen>
		</Specimens>
	</DemoSection>
</DocsPage>

<style>
	.photo-toggle {
		display: flex;
		align-items: center;
		gap: var(--space-2);
	}

	.backdrop {
		padding: var(--space-6);
		border-radius: var(--radius-md);
		background: var(--surface-sunken);
		background-size: cover;
		background-position: center;
	}

	.backdrop[data-photo] {
		background-image: url('https://cellar.thecrownbar.ch/public/bar/rooms/floor.jpeg');
	}

	.cards {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(240px, 100%), 1fr));
		gap: var(--space-4);
		align-items: start;
	}

	.stat {
		display: flex;
		align-items: baseline;
		gap: var(--space-3);
		margin: var(--space-3) 0 var(--space-1);
	}

	.stat-value {
		font-family: var(--font-serif);
		font-weight: var(--weight-black);
		font-size: var(--size-display-lg);
		line-height: 0.9;
		letter-spacing: var(--tracking-display);
	}

	.stat-unit {
		font-size: var(--size-lg);
		color: var(--text-secondary);
	}

	.panel-text {
		max-width: 34ch;
		margin: var(--space-4) 0 var(--space-6);
		font-size: var(--size-sm);
		line-height: var(--leading-normal);
		color: var(--text-secondary);
	}

	.panel-actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
	}

	.panel-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-3);
		margin-bottom: var(--space-3);
	}

	.panel-title {
		margin: 0 0 var(--space-5);
		font-weight: var(--weight-semibold);
		font-size: var(--size-display-sm);
		line-height: var(--leading-snug);
		letter-spacing: var(--tracking-tight);
	}

	.details {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
		margin: 0;
		padding: 0;
		list-style: none;

		& li {
			display: flex;
			align-items: center;
			gap: var(--space-3);
			font-size: var(--size-sm);
			color: var(--text-secondary);
		}

		& :global(svg) {
			flex: none;
			color: var(--text-tertiary);
		}

		& strong {
			color: var(--text-primary);
		}
	}
</style>
