<script lang="ts">
	import TextReveal from '$lib/components/TextReveal/TextReveal.svelte';
	import Badge from '$lib/components/Badge/Badge.svelte';
	import Icon from '../_demo/Icon.svelte';
	import { docsNav } from '../_demo/nav.js';
	import { version } from '../../../package.json';

	const byLabel = (label: string) => docsNav.find((s) => s.label === label)?.items ?? [];
	const foundations = byLabel('Grundlagen');
	const components = byLabel('Komponenten');
	const examples = byLabel('Beispiel-Apps');
	const lab = byLabel('Motion-Lab');
</script>

<svelte:head>
	<title>Crown Design</title>
</svelte:head>

<div class="overview">
	<header class="hero">
		<p class="crown-eyebrow">The Crown Bar · Rapperswil</p>
		<TextReveal as="h1" text="Crown Design System" class="crown-display hero-title" />
		<p class="hero-lead">
			Gemeinsame Svelte-Komponenten für die internen Apps der Crown Bar — Lohn, Eventplanung,
			Schichten. Schwarz und Weiss mit warmen Neutraltönen, feine Linien, scharfe Ecken, deutsch
			und im Schweizer Format.
		</p>
		<div class="hero-facts">
			<Badge tone="neutral" variant="outline">v{version}</Badge>
			<Badge tone="neutral" variant="outline">Svelte 5</Badge>
			<Badge tone="neutral" variant="outline">de-CH</Badge>
			<Badge tone="neutral" variant="outline">Hell &amp; Dunkel</Badge>
		</div>
	</header>

	<section class="install" aria-labelledby="install-title">
		<h2 id="install-title" class="crown-eyebrow">Einbinden</h2>
		<pre><code><span class="c">// +layout.svelte</span>
import '@crown/design/styles';       <span class="c">// Tokens</span>
import '@crown/design/styles/base';  <span class="c">// optional: Resets + .crown-display</span>

import &#123; Button, FormField, Input, toast &#125; from '@crown/design';</code></pre>
	</section>

	<section aria-labelledby="examples-title" class="group">
		<div class="group-head">
			<h2 id="examples-title">Beispiel-Apps</h2>
			<p>Ganze Oberflächen aus den Komponenten — so sehen sie im Zusammenspiel aus.</p>
		</div>
		<div class="tiles tiles--feature">
			{#each examples as item (item.href)}
				<a class="tile tile--feature" href={item.href}>
					<span class="tile-icon">{#if item.icon}<Icon name={item.icon} size={20} />{/if}</span>
					<span class="tile-title">{item.label}</span>
					<span class="tile-summary">{item.summary}</span>
					<span class="tile-go">App öffnen <Icon name="arrow" /></span>
				</a>
			{/each}
		</div>
	</section>

	<section aria-labelledby="components-title" class="group">
		<div class="group-head">
			<h2 id="components-title">Komponenten</h2>
			<p>Jede Variante, jeder Zustand — zum Anklicken, Tippen und Durchtabben.</p>
		</div>
		<div class="tiles">
			{#each components as item (item.href)}
				<a class="tile" href={item.href}>
					<span class="tile-icon">{#if item.icon}<Icon name={item.icon} />{/if}</span>
					<span class="tile-title">{item.label}</span>
					<span class="tile-summary">{item.summary}</span>
				</a>
			{/each}
		</div>
	</section>

	<section aria-labelledby="foundations-title" class="group">
		<div class="group-head">
			<h2 id="foundations-title">Grundlagen</h2>
			<p>Die Tokens, auf denen alles aufbaut. Nur diese Namen verwenden — keine eigenen erfinden.</p>
		</div>
		<div class="tiles">
			{#each foundations as item (item.href)}
				<a class="tile" href={item.href}>
					<span class="tile-icon">{#if item.icon}<Icon name={item.icon} />{/if}</span>
					<span class="tile-title">{item.label}</span>
					<span class="tile-summary">{item.summary}</span>
				</a>
			{/each}
		</div>
	</section>

	<p class="lab-line">
		Motion-Lab zum Prüfen der Animationen:
		{#each lab as item, i (item.href)}
			<a href={item.href}>{item.label}</a>{i < lab.length - 1 ? ' · ' : ''}
		{/each}
	</p>
</div>

<style>
	.overview {
		display: flex;
		flex-direction: column;
		gap: var(--space-16);
		max-width: 1040px;
		margin: 0 auto;
		padding-bottom: var(--space-16);
	}

	.hero {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--space-4);
		padding-top: var(--space-8);
	}

	:global(.hero-title) {
		font-size: clamp(var(--size-display-md), 7vw, var(--size-display-xl));
	}

	.hero-lead {
		max-width: 58ch;
		margin: 0;
		font-size: var(--size-lg);
		line-height: var(--leading-normal);
		color: var(--text-secondary);
	}

	.hero-facts {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
	}

	.install {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);

		& h2 {
			margin: 0;
		}

		& pre {
			margin: 0;
			padding: var(--space-5);
			overflow-x: auto;

			background: var(--surface-sunken);
			border: var(--border-hairline) solid var(--border-subtle);
			border-radius: var(--radius-md);
			font-family: var(--font-mono);
			font-size: var(--size-xs);
			line-height: var(--leading-relaxed);
			color: var(--text-primary);
		}

		& .c {
			color: var(--text-tertiary);
		}
	}

	.group {
		display: flex;
		flex-direction: column;
		gap: var(--space-5);
	}

	.group-head {
		display: flex;
		flex-direction: column;
		gap: var(--space-1);

		& h2 {
			margin: 0;
			font-size: var(--size-2xl);
			font-weight: var(--weight-semibold);
			letter-spacing: var(--tracking-tight);
		}

		& p {
			margin: 0;
			font-size: var(--size-sm);
			color: var(--text-secondary);
		}
	}

	.tiles {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(220px, 100%), 1fr));
		gap: var(--space-3);
	}

	.tiles--feature {
		grid-template-columns: repeat(auto-fill, minmax(min(320px, 100%), 1fr));
	}

	.tile {
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
		padding: var(--space-5);

		background: var(--surface-card);
		border: var(--border-hairline) solid var(--border-subtle);
		border-radius: var(--radius-md);
		color: var(--text-primary);
		text-decoration: none;

		transition:
			border-color var(--duration-fast) var(--ease-standard),
			background-color var(--duration-fast) var(--ease-standard);

		&:focus-visible {
			outline: var(--border-thick) solid var(--focus-ring);
			outline-offset: 2px;
		}
	}

	.tile--feature {
		gap: var(--space-3);
		padding: var(--space-6);
		background: var(--surface-inverse);
		border-color: var(--surface-inverse);
		color: var(--text-inverse);

		& .tile-summary,
		& .tile-icon {
			color: inherit;
			opacity: 0.72;
		}

		& .tile-title {
			font-family: var(--font-serif);
			font-weight: var(--weight-black);
			font-size: var(--size-display-sm);
			letter-spacing: var(--tracking-display);
		}
	}

	@media (hover: hover) {
		.tile:not(.tile--feature):hover {
			border-color: var(--border-strong);
		}
	}

	.tile-icon {
		display: inline-flex;
		color: var(--text-secondary);
	}

	.tile-title {
		font-size: var(--size-md);
		font-weight: var(--weight-semibold);
	}

	.tile-summary {
		font-size: var(--size-sm);
		line-height: var(--leading-normal);
		color: var(--text-secondary);
	}

	.tile-go {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		margin-top: var(--space-2);
		font-size: var(--size-sm);
		font-weight: var(--weight-semibold);
	}

	.lab-line {
		margin: 0;
		font-size: var(--size-sm);
		color: var(--text-secondary);

		& a {
			color: var(--text-primary);
			text-underline-offset: 2px;
		}
	}
</style>
