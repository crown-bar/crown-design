<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		eyebrow: string;
		title: string;
		lead?: string;
		/** In-page jump links, in page order. */
		sections?: { id: string; label: string }[];
		/** Extra header content under the lead (e.g. controls). */
		aside?: Snippet;
		children: Snippet;
	}

	let { eyebrow, title, lead, sections = [], aside, children }: Props = $props();
</script>

<svelte:head>
	<title>{title} · Crown Design</title>
</svelte:head>

<div class="docs-page">
	<header class="docs-header">
		<p class="crown-eyebrow">{eyebrow}</p>
		<h1 class="crown-display docs-title">{title}</h1>
		{#if lead}<p class="docs-lead">{lead}</p>{/if}
		{@render aside?.()}
		{#if sections.length > 1}
			<nav class="docs-toc" aria-label="Auf dieser Seite">
				{#each sections as s (s.id)}
					<a href="#{s.id}">{s.label}</a>
				{/each}
			</nav>
		{/if}
	</header>

	{@render children()}
</div>

<style>
	.docs-page {
		display: flex;
		flex-direction: column;
		gap: var(--space-16);
		max-width: 1040px;
		margin: 0 auto;
		padding-bottom: var(--space-16);
	}

	.docs-header {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--space-3);
	}

	.docs-title {
		font-size: var(--size-display-md);
	}

	.docs-lead {
		max-width: 62ch;
		margin: 0;
		font-size: var(--size-md);
		line-height: var(--leading-normal);
		color: var(--text-secondary);
	}

	.docs-toc {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-1) var(--space-2);
		margin-top: var(--space-3);

		& a {
			display: inline-flex;
			align-items: center;
			height: 28px;
			padding: 0 var(--space-3);

			border: var(--border-hairline) solid var(--border-default);
			border-radius: var(--radius-pill);
			font-size: var(--size-xs);
			font-weight: var(--weight-medium);
			color: var(--text-secondary);
			text-decoration: none;

			transition:
				background-color var(--duration-fast) var(--ease-standard),
				color var(--duration-fast) var(--ease-standard);

			&:focus-visible {
				outline: var(--border-thick) solid var(--focus-ring);
				outline-offset: 2px;
			}
		}
	}

	@media (hover: hover) {
		.docs-toc a:hover {
			background: var(--surface-hover);
			color: var(--text-primary);
		}
	}

	@media (pointer: coarse) {
		.docs-toc a {
			height: 36px;
		}
	}
</style>
