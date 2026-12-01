<script lang="ts">
	import DocsPage from '../../../_demo/DocsPage.svelte';
	import DemoSection from '../../../_demo/DemoSection.svelte';
	import Button from '$lib/components/Button/Button.svelte';
	import Input from '$lib/components/Input/Input.svelte';

	const space = ['1', '2', '3', '4', '5', '6', '8', '10', '12', '16', '20', '24'].map((n) => ({
		token: `--space-${n}`,
		px: { '1': 4, '2': 8, '3': 12, '4': 16, '5': 20, '6': 24, '8': 32, '10': 40, '12': 48, '16': 64, '20': 80, '24': 96 }[n]!
	}));
	const radii = [
		['--radius-none', '0'],
		['--radius-xs', '2px'],
		['--radius-sm', '4px · Standard'],
		['--radius-md', '6px'],
		['--radius-lg', '10px'],
		['--radius-pill', '999px']
	];
	const shadows = ['--shadow-xs', '--shadow-sm', '--shadow-md', '--shadow-lg', '--shadow-xl'];
	const layers = [
		['--z-base', '0', 'Inhalt'],
		['--z-sticky', '100', 'App-Header, Tabellenkopf'],
		['--z-overlay', '500', 'Hintergründe'],
		['--z-modal', '1000', 'Dialog, Sheet'],
		['--z-popover', '1100', 'Alle schwebenden Panels — auch in Dialogen'],
		['--z-toast', '1500', 'Toasts, Skip-Link']
	];
	const sizes = ['sm', 'md', 'lg'] as const;
	const heights = { sm: 32, md: 40, lg: 48 };
</script>

<DocsPage
	eyebrow="Grundlagen"
	title="Abstände & Form"
	lead="Ein 4px-Raster, scharfe Ecken (4px Standard) und Haarlinien statt Schatten. Schatten nur für Dinge, die wirklich schweben."
	sections={[
		{ id: 'space', label: 'Abstände' },
		{ id: 'radii', label: 'Radien' },
		{ id: 'shadows', label: 'Schatten' },
		{ id: 'heights', label: 'Höhen' },
		{ id: 'layers', label: 'Ebenen' }
	]}
>
	<DemoSection id="space" title="Abstände" description="--space-* für Padding, Gaps und Margins. Grosszügig: lieber eine Stufe mehr.">
		<div class="space">
			{#each space as s (s.token)}
				<div class="space-row">
					<code>{s.token}</code>
					<span class="space-px">{s.px}px</span>
					<span class="space-bar" style:width="var({s.token})"></span>
				</div>
			{/each}
		</div>
	</DemoSection>

	<DemoSection id="radii" title="Radien">
		<div class="boxes">
			{#each radii as [token, note] (token)}
				<div class="box-item">
					<div class="radius-box" style:border-radius="var({token})"></div>
					<code>{token}</code>
					<span>{note}</span>
				</div>
			{/each}
		</div>
	</DemoSection>

	<DemoSection id="shadows" title="Schatten" description="Menüs und Popover --shadow-md, Dialoge --shadow-lg, Sheets --shadow-xl. Karten bleiben flach.">
		<div class="boxes boxes--shadow">
			{#each shadows as token (token)}
				<div class="box-item">
					<div class="shadow-box" style:box-shadow="var({token})"></div>
					<code>{token}</code>
				</div>
			{/each}
		</div>
	</DemoSection>

	<DemoSection id="heights" title="Höhen" description="--control-height-sm|md|lg für Buttons und Eingaben. Alles Antippbare unter --touch-target (44px) bekommt auf Touchgeräten eine grössere Trefferfläche.">
		<div class="heights">
			{#each sizes as size (size)}
				<div class="height-row">
					<code>--control-height-{size} · {heights[size]}px</code>
					<div class="height-controls">
						<Input {size} placeholder="Eingabe" aria-label="Beispiel {size}" />
						<Button {size} variant="secondary">Button</Button>
					</div>
				</div>
			{/each}
			<div class="height-row">
				<code>--touch-target · 44px</code>
				<div class="touch-demo" aria-hidden="true"><span></span></div>
			</div>
		</div>
	</DemoSection>

	<DemoSection id="layers" title="Ebenen" description="Schwebende Panels sind an <body> angehängt und liegen über Dialogen — deshalb --z-popover über --z-modal.">
		<ol class="layers">
			{#each [...layers].reverse() as [token, value, use], i (token)}
				<li style:--i={i}>
					<code>{token}</code>
					<span class="layer-value">{value}</span>
					<span class="layer-use">{use}</span>
				</li>
			{/each}
		</ol>
	</DemoSection>
</DocsPage>

<style>
	code {
		font-family: var(--font-mono);
		font-size: var(--size-2xs);
		color: var(--text-secondary);
	}

	.space {
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
	}

	.space-row {
		display: grid;
		grid-template-columns: 96px 48px minmax(0, 1fr);
		align-items: center;
		gap: var(--space-3);
	}

	.space-px {
		font-size: var(--size-xs);
		color: var(--text-tertiary);
		font-variant-numeric: tabular-nums;
	}

	.space-bar {
		height: 12px;
		background: var(--text-primary);
		border-radius: var(--radius-xs);
	}

	.boxes {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(140px, 100%), 1fr));
		gap: var(--space-6) var(--space-4);
	}

	.box-item {
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
		font-size: var(--size-xs);
		color: var(--text-tertiary);
	}

	.radius-box {
		height: 72px;
		margin-bottom: var(--space-2);
		background: var(--surface-sunken);
		border: var(--border-hairline) solid var(--border-strong);
	}

	.boxes--shadow {
		padding: var(--space-8);
		background: var(--surface-page);
		border: var(--border-hairline) solid var(--border-subtle);
		border-radius: var(--radius-md);
	}

	.shadow-box {
		height: 72px;
		margin-bottom: var(--space-3);
		background: var(--surface-card);
		border-radius: var(--radius-sm);
	}

	.heights {
		display: flex;
		flex-direction: column;
		border-top: var(--border-hairline) solid var(--border-subtle);
	}

	.height-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-3);
		padding: var(--space-4) 0;
		border-bottom: var(--border-hairline) solid var(--border-subtle);
	}

	.height-controls {
		display: flex;
		gap: var(--space-2);
		width: min(100%, 360px);
	}

	.touch-demo {
		display: grid;
		place-items: center;
		width: var(--touch-target);
		height: var(--touch-target);
		border: var(--border-hairline) dashed var(--border-strong);
		border-radius: var(--radius-sm);

		& span {
			width: 16px;
			height: 16px;
			border: var(--border-hairline) solid var(--border-control);
			border-radius: var(--radius-xs);
		}
	}

	.layers {
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
		margin: 0;
		padding: 0;
		list-style: none;

		& li {
			display: grid;
			grid-template-columns: 110px 48px minmax(0, 1fr);
			align-items: center;
			gap: var(--space-3);
			margin-left: calc(var(--i) * var(--space-3));
			padding: var(--space-3) var(--space-4);
			background: var(--surface-card);
			border: var(--border-hairline) solid var(--border-subtle);
			border-radius: var(--radius-sm);
		}
	}

	.layer-value {
		font-size: var(--size-xs);
		font-variant-numeric: tabular-nums;
		color: var(--text-tertiary);
	}

	.layer-use {
		font-size: var(--size-sm);
	}
</style>
