<script lang="ts">
	import DocsPage from '../../../_demo/DocsPage.svelte';
	import DemoSection from '../../../_demo/DemoSection.svelte';

	const display = [
		['--size-display-2xl', '88px'],
		['--size-display-xl', '64px'],
		['--size-display-lg', '48px'],
		['--size-display-md', '34px'],
		['--size-display-sm', '26px']
	];
	const ui = [
		['--size-2xl', '24px', 'Seitentitel in Apps'],
		['--size-xl', '20px', 'Abschnittstitel'],
		['--size-lg', '18px', 'Einleitung'],
		['--size-md', '16px', 'Fliesstext, Eingaben auf dem Handy'],
		['--size-sm', '14px', 'Standard für UI und Tabellen'],
		['--size-xs', '13px', 'Hilfetext, Metadaten'],
		['--size-2xs', '11px', 'Eyebrows, Labels in Grafiken']
	];
	const weights = [
		['--weight-light', 300],
		['--weight-regular', 400],
		['--weight-medium', 500],
		['--weight-semibold', 600],
		['--weight-bold', 700],
		['--weight-black', 900]
	] as const;
	const leading = [
		['--leading-tight', '1.05'],
		['--leading-snug', '1.2'],
		['--leading-normal', '1.5'],
		['--leading-relaxed', '1.65']
	];
</script>

<DocsPage
	eyebrow="Grundlagen"
	title="Typografie"
	lead="Tiempos Fine nur für grosse Titel. Helvetica Now für die ganze Oberfläche — Labels, Tabellen, Fliesstext."
	sections={[
		{ id: 'families', label: 'Schriften' },
		{ id: 'display', label: 'Display' },
		{ id: 'ui', label: 'UI-Grössen' },
		{ id: 'weights', label: 'Schnitte' },
		{ id: 'utilities', label: 'Klassen' },
		{ id: 'leading', label: 'Zeilenabstand' }
	]}
>
	<DemoSection id="families" title="Schriften">
		<div class="families">
			<div class="family">
				<span class="family-sample" style="font-family: var(--font-serif); font-weight: var(--weight-black)">Aa</span>
				<code>--font-serif</code>
				<p>Tiempos Fine · nur Display, nie unter 26px</p>
			</div>
			<div class="family">
				<span class="family-sample" style="font-family: var(--font-sans); font-weight: var(--weight-bold)">Aa</span>
				<code>--font-sans</code>
				<p>Helvetica Now (Systemfallback) · alles in der UI</p>
			</div>
			<div class="family">
				<span class="family-sample" style="font-family: var(--font-mono)">Aa</span>
				<code>--font-mono</code>
				<p>Tastenkürzel, Codes, Token-Namen</p>
			</div>
		</div>
	</DemoSection>

	<DemoSection id="display" title="Display" description="Serif, Schnitt Black, --tracking-display. Für Seitentitel, Kennzahlen, Marketing.">
		<div class="scale">
			{#each display as [token, px] (token)}
				<div class="scale-row">
					<span class="scale-meta"><code>{token}</code> {px}</span>
					<span class="crown-display scale-sample" style:font-size="var({token})">Hochzeit am See</span>
				</div>
			{/each}
		</div>
	</DemoSection>

	<DemoSection id="ui" title="UI-Grössen">
		<div class="scale">
			{#each ui as [token, px, use] (token)}
				<div class="scale-row">
					<span class="scale-meta"><code>{token}</code> {px}</span>
					<span class="scale-sample" style:font-size="var({token})">Schicht Samstag, 18:00 – 02:00</span>
					<span class="scale-use">{use}</span>
				</div>
			{/each}
		</div>
	</DemoSection>

	<DemoSection id="weights" title="Schnitte">
		<div class="weights">
			{#each weights as [token, w] (token)}
				<div class="weight">
					<span style:font-weight="var({token})" class="weight-sample">Crown {w}</span>
					<code>{token}</code>
				</div>
			{/each}
		</div>
	</DemoSection>

	<DemoSection id="utilities" title="Klassen aus base.css" description="Opt-in über @crown/design/styles/base.">
		<div class="utilities">
			<div>
				<code>.crown-eyebrow</code>
				<p class="crown-eyebrow">Event · Samstag</p>
			</div>
			<div>
				<code>.crown-display</code>
				<p class="crown-display" style="font-size: var(--size-display-sm)">Firmenapéro Weber AG</p>
			</div>
			<div>
				<code>.crown-poster</code>
				<p class="crown-poster" style="font-size: var(--size-display-sm)">ENTRA OPEN AIR</p>
			</div>
			<div>
				<code>.crown-body</code>
				<p class="crown-body">Mit 30 % Anzahlung ist das Datum reserviert; bis 14 Tage vorher rückerstattbar.</p>
			</div>
		</div>
	</DemoSection>

	<DemoSection id="leading" title="Zeilenabstand">
		<div class="leading">
			{#each leading as [token, v] (token)}
				<div>
					<code>{token} · {v}</code>
					<p style:line-height="var({token})">
						Trinkgeld wird wöchentlich gesammelt und gleichmässig auf Service und Bar verteilt. Schürzen
						für Bar und Küche werden gestellt.
					</p>
				</div>
			{/each}
		</div>
	</DemoSection>
</DocsPage>

<style>
	code {
		font-family: var(--font-mono);
		font-size: var(--size-2xs);
		color: var(--text-secondary);
	}

	.families {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(240px, 100%), 1fr));
		gap: var(--space-3);
	}

	.family {
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
		padding: var(--space-5);
		background: var(--surface-card);
		border: var(--border-hairline) solid var(--border-subtle);
		border-radius: var(--radius-md);

		& p {
			margin: 0;
			font-size: var(--size-sm);
			color: var(--text-secondary);
		}
	}

	.family-sample {
		font-size: var(--size-display-lg);
		line-height: 1;
	}

	.scale {
		display: flex;
		flex-direction: column;
		border-top: var(--border-hairline) solid var(--border-subtle);
	}

	.scale-row {
		display: grid;
		grid-template-columns: 180px minmax(0, 1fr) auto;
		align-items: baseline;
		gap: var(--space-4);
		padding: var(--space-4) 0;
		border-bottom: var(--border-hairline) solid var(--border-subtle);
	}

	.scale-meta {
		font-size: var(--size-2xs);
		color: var(--text-secondary);
	}

	.scale-sample {
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.scale-use {
		font-size: var(--size-xs);
		color: var(--text-tertiary);
	}

	@media (max-width: 640px) {
		.scale-row {
			grid-template-columns: minmax(0, 1fr);
			gap: var(--space-1);
		}
	}

	.weights {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(160px, 100%), 1fr));
		gap: var(--space-4);
	}

	.weight {
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
	}

	.weight-sample {
		font-size: var(--size-xl);
	}

	.utilities,
	.leading {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(280px, 100%), 1fr));
		gap: var(--space-6);

		& > div {
			display: flex;
			flex-direction: column;
			gap: var(--space-2);
		}
	}

	.leading p {
		max-width: 40ch;
		margin: 0;
		font-size: var(--size-sm);
		color: var(--text-secondary);
	}
</style>
