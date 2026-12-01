<script lang="ts">
	import DocsPage from '../../../_demo/DocsPage.svelte';
	import DemoSection from '../../../_demo/DemoSection.svelte';
	import Button from '$lib/components/Button/Button.svelte';
	import * as Select from '$lib/components/Select/index.js';
	import Checkbox from '$lib/components/Checkbox/Checkbox.svelte';
	import Switch from '$lib/components/Switch/Switch.svelte';
	import Label from '$lib/components/Label/Label.svelte';

	const easings = [
		['--ease-out', 'Eintritte: Panels, Toasts, alles was erscheint'],
		['--ease-in', 'Austritte, ~2/3 der Eintrittsdauer'],
		['--ease-standard', 'Zustandswechsel an Ort: Farbe, Hover'],
		['--ease-emphasis', 'Grössere Flächen, Sheets'],
		['--ease-spring', 'Nur kleine Bestätigungen: Häkchen, Switch, Radio']
	];
	const durations = [
		['--duration-instant', '80ms'],
		['--duration-fast', '120ms'],
		['--duration-normal', '200ms'],
		['--duration-slow', '320ms'],
		['--duration-slower', '480ms']
	];
	const distances = [
		['--motion-shift-sm', '4px', 'Popover, Menu, Tooltip'],
		['--motion-shift-md', '8px', 'Toasts, Inline-Einblendungen'],
		['--motion-shift-lg', '16px', 'Sheets, grosse Flächen'],
		['--motion-scale-in', '0.96', 'Dialog skaliert herein'],
		['--motion-press', '0.97', 'Druck auf kleine Bedienelemente']
	];

	let played = $state(false);
	let duration = $state('--duration-slower');
	let checked = $state(false);
	let on = $state(false);
</script>

<DocsPage
	eyebrow="Grundlagen"
	title="Bewegung"
	lead="Bewegung erklärt: woher etwas kommt, was sich geändert hat, dass etwas geklappt hat. Nie Dekoration. Was beim Laden schon da ist, animiert nicht."
	sections={[
		{ id: 'easings', label: 'Kurven' },
		{ id: 'durations', label: 'Dauern' },
		{ id: 'distances', label: 'Distanzen' },
		{ id: 'feel', label: 'Zum Anfassen' }
	]}
>
	<DemoSection id="easings" title="Kurven" description="Abspielen, um die Kurven nebeneinander zu vergleichen.">
		<div class="controls">
			<Button size="sm" onclick={() => (played = !played)}>{played ? 'Zurück' : 'Abspielen'}</Button>
			<div class="duration-select">
				<Select.Root type="single" bind:value={duration} items={durations.map(([t, ms]) => ({ value: t, label: `${t} · ${ms}` }))}>
					<Select.Trigger size="sm" aria-label="Dauer">
						<Select.Value placeholder="Dauer" />
					</Select.Trigger>
					<Select.Content>
						{#each durations as [t, ms] (t)}
							<Select.Item value={t} label="{t} · {ms}">{t} · {ms}</Select.Item>
						{/each}
					</Select.Content>
				</Select.Root>
			</div>
		</div>
		<div class="easings">
			{#each easings as [token, use] (token)}
				<div class="easing">
					<div class="easing-meta">
						<code>{token}</code>
						<span>{use}</span>
					</div>
					<div class="track">
						<span
							class="dot"
							data-played={played ? true : undefined}
							style:transition-timing-function="var({token})"
							style:transition-duration="var({duration})"
						></span>
					</div>
				</div>
			{/each}
		</div>
	</DemoSection>

	<DemoSection id="durations" title="Dauern">
		<div class="table-list">
			{#each durations as [token, ms] (token)}
				<div class="table-list-row">
					<code>{token}</code>
					<span>{ms}</span>
				</div>
			{/each}
		</div>
	</DemoSection>

	<DemoSection id="distances" title="Distanzen" description="Bei «Bewegung reduzieren» fallen diese auf 0 bzw. 1 — Animationen daraus werden automatisch zu Überblendungen.">
		<div class="table-list">
			{#each distances as [token, value, use] (token)}
				<div class="table-list-row">
					<code>{token}</code>
					<span>{value}</span>
					<span class="use">{use}</span>
				</div>
			{/each}
		</div>
	</DemoSection>

	<DemoSection id="feel" title="Zum Anfassen" description="--ease-spring mit kleinem Überschwingen, nur für taktile Bestätigungen.">
		<div class="feel">
			<div class="feel-item">
				<Checkbox id="motion-check" bind:checked />
				<Label for="motion-check" size="sm">Häkchen</Label>
			</div>
			<div class="feel-item">
				<Switch id="motion-switch" bind:checked={on} />
				<Label for="motion-switch" size="sm">Schalter</Label>
			</div>
			<Button variant="secondary">Drücken (--motion-press)</Button>
		</div>
	</DemoSection>
</DocsPage>

<style>
	code {
		font-family: var(--font-mono);
		font-size: var(--size-2xs);
		color: var(--text-primary);
	}

	.controls {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-3);
	}

	.duration-select {
		width: 260px;
	}

	.easings {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
	}

	.easing {
		display: grid;
		grid-template-columns: minmax(0, 260px) minmax(0, 1fr);
		align-items: center;
		gap: var(--space-4);
	}

	@media (max-width: 640px) {
		.easing {
			grid-template-columns: minmax(0, 1fr);
			gap: var(--space-2);
		}
	}

	.easing-meta {
		display: flex;
		flex-direction: column;
		gap: 2px;

		& span {
			font-size: var(--size-xs);
			color: var(--text-secondary);
		}
	}

	.track {
		container-type: inline-size;
		position: relative;
		height: 24px;
		background: var(--surface-sunken);
		border-radius: var(--radius-pill);
	}

	.dot {
		position: absolute;
		top: 4px;
		left: 4px;
		width: 16px;
		height: 16px;
		background: var(--text-primary);
		border-radius: var(--radius-pill);
		transition-property: translate;
	}

	.dot[data-played] {
		translate: calc(100cqi - 24px) 0;
	}

	.table-list {
		display: flex;
		flex-direction: column;
		border-top: var(--border-hairline) solid var(--border-subtle);
	}

	.table-list-row {
		display: grid;
		grid-template-columns: 180px 64px minmax(0, 1fr);
		align-items: center;
		gap: var(--space-3);
		padding: var(--space-3) 0;
		border-bottom: var(--border-hairline) solid var(--border-subtle);
		font-size: var(--size-sm);
		font-variant-numeric: tabular-nums;
	}

	.use {
		color: var(--text-secondary);
	}

	.feel {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-8);
	}

	.feel-item {
		display: flex;
		align-items: center;
		gap: var(--space-2);
	}
</style>
