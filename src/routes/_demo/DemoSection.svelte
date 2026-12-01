<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		id: string;
		title: string;
		description?: string;
		children: Snippet;
	}

	let { id, title, description, children }: Props = $props();
</script>

<section {id} class="demo-section" aria-labelledby="{id}-title">
	<div class="demo-section-head">
		<h2 id="{id}-title" class="demo-section-title">{title}</h2>
		{#if description}<p class="demo-section-description">{description}</p>{/if}
	</div>
	{@render children()}
</section>

<style>
	.demo-section {
		display: flex;
		flex-direction: column;
		gap: var(--space-5);
		/* Clear the sticky app header when jumped to. */
		scroll-margin-top: calc(var(--header-height) + var(--space-6));
	}

	.demo-section-head {
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
	}

	.demo-section-title {
		margin: 0;
		font-size: var(--size-xl);
		font-weight: var(--weight-semibold);
		line-height: var(--leading-snug);
		letter-spacing: var(--tracking-tight);
	}

	.demo-section-description {
		max-width: 68ch;
		margin: 0;
		font-size: var(--size-sm);
		line-height: var(--leading-normal);
		color: var(--text-secondary);

		& :global(code) {
			font-family: var(--font-mono);
			font-size: 0.92em;
		}
	}
</style>
