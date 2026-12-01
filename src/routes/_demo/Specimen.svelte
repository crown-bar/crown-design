<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		label?: string;
		/** Span the full row. */
		wide?: boolean;
		/** Stretch content to the cell width instead of centring it. */
		stretch?: boolean;
		children: Snippet;
	}

	let { label, wide = false, stretch = false, children }: Props = $props();
</script>

<div class="specimen" data-wide={wide ? true : undefined} data-stretch={stretch ? true : undefined}>
	{#if label}<span class="specimen-label">{label}</span>{/if}
	<div class="specimen-body">{@render children()}</div>
</div>

<style>
	.specimen {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
		min-width: 0;
		padding: var(--space-5);
		/* Inner hairlines; the grid clips the ones on its outer edge. */
		box-shadow:
			1px 0 0 var(--border-subtle),
			0 1px 0 var(--border-subtle);
	}

	.specimen[data-wide] {
		grid-column: 1 / -1;
	}

	.specimen-label {
		font-family: var(--font-mono);
		font-size: var(--size-2xs);
		color: var(--text-secondary);
	}

	.specimen-body {
		display: flex;
		flex: 1;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: var(--space-3);
		min-width: 0;
	}

	.specimen[data-stretch] .specimen-body {
		flex-direction: column;
		flex-wrap: nowrap;
		align-items: stretch;
		justify-content: flex-start;
	}
</style>
