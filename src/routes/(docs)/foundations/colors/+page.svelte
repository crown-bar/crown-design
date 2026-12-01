<script lang="ts">
	import { tick } from 'svelte';
	import DocsPage from '../../../_demo/DocsPage.svelte';
	import DemoSection from '../../../_demo/DemoSection.svelte';
	import { theme } from '../../../_demo/theme.svelte.js';

	let resolved = $state<Record<string, string>>({});

	const groups = [
		{
			id: 'brand',
			title: 'Marke',
			description: 'Schwarz und Weiss sind die Marke. Alles andere ist Unterstützung.',
			tokens: ['--crown-black', '--crown-white']
		},
		{
			id: 'neutral',
			title: 'Neutrale Skala',
			description: 'Warm, leicht ins Beige. Komponenten verwenden sie nie direkt, nur über die semantischen Tokens unten.',
			tokens: ['--neutral-0', '--neutral-50', '--neutral-100', '--neutral-200', '--neutral-300', '--neutral-400', '--neutral-500', '--neutral-600', '--neutral-700', '--neutral-800', '--neutral-900', '--neutral-950']
		},
		{
			id: 'accents',
			title: 'Akzente',
			description: 'Gedämpft und sparsam. Im dunklen Design werden die -600-Töne aufgehellt.',
			tokens: ['--green-600', '--green-100', '--gold-600', '--gold-100', '--red-600', '--red-100', '--blue-600', '--blue-100']
		},
		{
			id: 'surfaces',
			title: 'Flächen',
			tokens: ['--surface-page', '--surface-card', '--surface-sunken', '--surface-inverse', '--surface-hover', '--surface-active']
		},
		{
			id: 'text',
			title: 'Text',
			description: '--text-tertiary für Platzhalter und Metadaten, hält trotzdem 4.5:1 auf Karten.',
			tokens: ['--text-primary', '--text-secondary', '--text-tertiary', '--text-disabled', '--text-inverse', '--text-on-accent']
		},
		{
			id: 'borders',
			title: 'Linien',
			description: '--border-subtle bis --border-strong sind dekorative Haarlinien. Bedienelemente umranden immer --border-control (≥ 3:1, WCAG 1.4.11).',
			tokens: ['--border-subtle', '--border-default', '--border-strong', '--border-inverse', '--border-control', '--border-control-hover']
		},
		{
			id: 'action',
			title: 'Aktion & Fokus',
			tokens: ['--action-primary', '--action-primary-hover', '--action-primary-active', '--focus-ring']
		},
		{
			id: 'status',
			title: 'Status',
			description: 'Jede -fg-Farbe ist auf ihrer -bg-Fläche lesbar, in beiden Designs. Keine Dark-Mode-Overrides in Komponenten.',
			tokens: ['--status-success-fg', '--status-success-bg', '--status-warning-fg', '--status-warning-bg', '--status-danger-fg', '--status-danger-bg', '--status-info-fg', '--status-info-bg']
		}
	];

	$effect(() => {
		// Re-read whenever the theme flips.
		void theme.current;
		tick().then(() => {
			const styles = getComputedStyle(document.documentElement);
			const next: Record<string, string> = {};
			for (const g of groups) for (const t of g.tokens) next[t] = styles.getPropertyValue(t).trim();
			resolved = next;
		});
	});

	const statusPairs = ['success', 'warning', 'danger', 'info'] as const;
	const statusNames = { success: 'Bestätigt', warning: 'Ausstehend', danger: 'Abgesagt', info: 'Hinweis' };
</script>

<DocsPage
	eyebrow="Grundlagen"
	title="Farben"
	lead="Werte unten sind live aufgelöst — Design oben rechts umschalten, um die dunklen Werte zu sehen."
	sections={[...groups.map((g) => ({ id: g.id, label: g.title })), { id: 'pairs', label: 'Status-Paare' }]}
>
	{#each groups as group (group.id)}
		<DemoSection id={group.id} title={group.title} description={group.description}>
			<div class="swatches">
				{#each group.tokens as token (token)}
					<div class="swatch">
						<div class="swatch-color" style:background="var({token})"></div>
						<code class="swatch-name">{token}</code>
						<span class="swatch-value">{resolved[token] ?? ''}</span>
					</div>
				{/each}
			</div>
		</DemoSection>
	{/each}

	<DemoSection id="pairs" title="Status-Paare" description="So werden die Status-Tokens zusammen eingesetzt.">
		<div class="pairs">
			{#each statusPairs as s (s)}
				<div class="pair" style:background="var(--status-{s}-bg)" style:color="var(--status-{s}-fg)">
					<strong>{statusNames[s]}</strong>
					<code>--status-{s}-fg / -bg</code>
				</div>
			{/each}
		</div>
	</DemoSection>
</DocsPage>

<style>
	.swatches {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(150px, 100%), 1fr));
		gap: var(--space-5) var(--space-3);
	}

	.swatch {
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
		min-width: 0;
	}

	.swatch-color {
		height: 64px;
		margin-bottom: var(--space-1);
		border: var(--border-hairline) solid var(--border-subtle);
		border-radius: var(--radius-sm);
	}

	.swatch-name {
		font-family: var(--font-mono);
		font-size: var(--size-2xs);
		font-weight: var(--weight-medium);
		color: var(--text-primary);
		word-break: break-all;
	}

	.swatch-value {
		min-height: 1lh;
		font-family: var(--font-mono);
		font-size: var(--size-2xs);
		color: var(--text-secondary);
		text-transform: uppercase;
	}

	.pairs {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(200px, 100%), 1fr));
		gap: var(--space-3);
	}

	.pair {
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
		padding: var(--space-4);
		border-radius: var(--radius-sm);
		font-size: var(--size-sm);

		& code {
			font-family: var(--font-mono);
			font-size: var(--size-2xs);
		}
	}
</style>
