<script lang="ts">
	import DocsPage from '../../../_demo/DocsPage.svelte';
	import DemoSection from '../../../_demo/DemoSection.svelte';
	import Specimens from '../../../_demo/Specimens.svelte';
	import Specimen from '../../../_demo/Specimen.svelte';
	import Button from '$lib/components/Button/Button.svelte';
	import * as Tabs from '$lib/components/Tabs/index.js';
	import { Pagination } from '$lib/components/Pagination/index.js';

	let tab = $state('overview');
	let page = $state(1);
	let shortPage = $state(2);
</script>

<DocsPage
	eyebrow="Komponenten"
	title="Navigation"
	lead="Tabs wechseln Ansichten innerhalb einer Seite, Pagination blättert durch Listen, die App-Shell trägt alles zusammen."
	sections={[
		{ id: 'tabs', label: 'Tabs' },
		{ id: 'pagination', label: 'Pagination' },
		{ id: 'app-shell', label: 'AppShell' }
	]}
>
	<DemoSection id="tabs" title="Tabs" description="Pfeiltasten wechseln, der Indikator gleitet nur bei einem echten Wechsel.">
		<Specimens min="320px">
			<Specimen label="horizontal · {tab}" wide stretch>
				<Tabs.Root bind:value={tab}>
					<Tabs.List>
						<Tabs.Trigger value="overview">Übersicht</Tabs.Trigger>
						<Tabs.Trigger value="shifts">Schichten</Tabs.Trigger>
						<Tabs.Trigger value="catering">Catering</Tabs.Trigger>
						<Tabs.Trigger value="payroll" disabled>Lohn</Tabs.Trigger>
					</Tabs.List>
					<Tabs.Content value="overview">Dienstplan Samstag zu 82 % besetzt — 3 Schichten offen.</Tabs.Content>
					<Tabs.Content value="shifts">14 Schichten diese Woche in Bar, Service und Küche.</Tabs.Content>
					<Tabs.Content value="catering">Fingerfood für 120 Personen, Lieferung 17:30.</Tabs.Content>
					<Tabs.Content value="payroll">Wird nach Abschluss der Lohnperiode freigegeben.</Tabs.Content>
				</Tabs.Root>
			</Specimen>
			<Specimen label="vertical" wide stretch>
				<Tabs.Root value="venue" orientation="vertical">
					<Tabs.List>
						<Tabs.Trigger value="venue">Lokal</Tabs.Trigger>
						<Tabs.Trigger value="staff">Team</Tabs.Trigger>
						<Tabs.Trigger value="billing">Abrechnung</Tabs.Trigger>
					</Tabs.List>
					<Tabs.Content value="venue">Standort Rapperswil, Di–Sa 17:00–00:30.</Tabs.Content>
					<Tabs.Content value="staff">12 aktive Mitarbeitende in 4 Funktionen.</Tabs.Content>
					<Tabs.Content value="billing">Rechnungen und Catering-Anzahlungen.</Tabs.Content>
				</Tabs.Root>
			</Specimen>
		</Specimens>
	</DemoSection>

	<DemoSection id="pagination" title="Pagination" description="Unter 560px wird daraus «Seite 3 von 24» mit Vor/Zurück.">
		<Specimens min="360px">
			<Specimen label="md · 24 Seiten · Seite {page}" stretch><Pagination bind:page pageCount={24} /></Specimen>
			<Specimen label="sm · 4 Seiten" stretch><Pagination size="sm" bind:page={shortPage} pageCount={4} /></Specimen>
		</Specimens>
	</DemoSection>

	<DemoSection id="app-shell" title="AppShell" description="Seitenleiste ab 960px, darunter ein Menü-Button mit Sheet. Mit Tab erscheint zuerst «Zum Inhalt springen». Diese Dokumentation läuft selbst in einer AppShell; zwei vollständige Apps zeigen sie im Einsatz.">
		<div class="shell-preview" aria-hidden="true">
			<div class="sp-side">
				<span class="sp-brand"></span>
				<span class="sp-item sp-item--active"></span>
				<span class="sp-item"></span>
				<span class="sp-item"></span>
				<span class="sp-label"></span>
				<span class="sp-item"></span>
				<span class="sp-item"></span>
			</div>
			<div class="sp-main">
				<div class="sp-header"><span></span><span></span></div>
				<div class="sp-content">
					<span class="sp-title"></span>
					<span class="sp-block"></span>
					<span class="sp-block sp-block--short"></span>
				</div>
			</div>
		</div>
		<div class="actions">
			<Button href="/examples/lohn">Crown Lohn öffnen</Button>
			<Button variant="secondary" href="/examples/events">Crown Events öffnen</Button>
		</div>
		<pre><code>&lt;AppShell.Root&gt;
  &#123;#snippet brand()&#125;Crown Lohn&#123;/snippet&#125;
  &#123;#snippet header()&#125;&lt;Avatar name="…" /&gt;&#123;/snippet&#125;
  &#123;#snippet sidebar()&#125;
    &lt;AppShell.Nav&gt;
      &lt;AppShell.NavGroup label="Personal"&gt;
        &lt;AppShell.NavItem href="/lohnlauf" active&gt;Lohnlauf&lt;/AppShell.NavItem&gt;
      &lt;/AppShell.NavGroup&gt;
    &lt;/AppShell.Nav&gt;
  &#123;/snippet&#125;
  …Seiteninhalt
&lt;/AppShell.Root&gt;</code></pre>
	</DemoSection>
</DocsPage>

<style>
	.shell-preview {
		display: grid;
		grid-template-columns: 160px minmax(0, 1fr);
		height: 240px;
		overflow: hidden;
		background: var(--surface-page);
		border: var(--border-hairline) solid var(--border-subtle);
		border-radius: var(--radius-md);

		& span {
			display: block;
			background: var(--surface-active);
			border-radius: var(--radius-xs);
		}
	}

	.sp-side {
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
		padding: var(--space-4) var(--space-3);
		background: var(--surface-card);
		border-right: var(--border-hairline) solid var(--border-subtle);
	}

	.shell-preview .sp-brand {
		width: 60%;
		height: 12px;
		margin-bottom: var(--space-3);
		background: var(--text-primary);
	}

	.shell-preview .sp-item {
		height: 18px;
		background: var(--surface-sunken);
	}

	.shell-preview .sp-item--active {
		background: var(--surface-active);
	}

	.shell-preview .sp-label {
		width: 40%;
		height: 6px;
		margin-top: var(--space-3);
	}

	.sp-main {
		display: flex;
		flex-direction: column;
	}

	.sp-header {
		display: flex;
		justify-content: flex-end;
		gap: var(--space-2);
		padding: var(--space-3) var(--space-4);
		border-bottom: var(--border-hairline) solid var(--border-subtle);

		& span {
			width: 22px;
			height: 22px;
		}
	}

	.sp-content {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
		padding: var(--space-5);
	}

	.shell-preview .sp-title {
		width: 40%;
		height: 16px;
		background: var(--text-primary);
	}

	.shell-preview .sp-block {
		height: 56px;
		background: var(--surface-card);
		border: var(--border-hairline) solid var(--border-subtle);
	}

	.shell-preview .sp-block--short {
		width: 70%;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
	}

	pre {
		margin: 0;
		padding: var(--space-5);
		overflow-x: auto;
		background: var(--surface-sunken);
		border: var(--border-hairline) solid var(--border-subtle);
		border-radius: var(--radius-md);
		font-family: var(--font-mono);
		font-size: var(--size-xs);
		line-height: var(--leading-relaxed);
	}
</style>
