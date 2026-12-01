<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		/** Minimum cell width before the grid wraps. */
		min?: string;
		children: Snippet;
	}

	let { min = '180px', children }: Props = $props();
</script>

<div class="specimens" style:--specimen-min={min}>
	{@render children()}
</div>

<style>
	.specimens {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(var(--specimen-min), 100%), 1fr));
		overflow: hidden;

		background: var(--surface-card);
		border: var(--border-hairline) solid var(--border-subtle);
		border-radius: var(--radius-md);
	}
</style>
