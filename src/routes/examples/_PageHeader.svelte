<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		eyebrow?: string;
		title: string;
		description?: string;
		/** Page actions, right-aligned (wrap below on narrow screens). */
		actions?: Snippet;
		/** Above the eyebrow, e.g. a back link. */
		before?: Snippet;
		/** Next to the title, e.g. a status Badge. */
		badge?: Snippet;
	}

	let { eyebrow, title, description, actions, before, badge }: Props = $props();
</script>

<header class="page-header">
	{@render before?.()}
	<div class="page-header-row">
		<div class="page-header-text">
			{#if eyebrow}<p class="crown-eyebrow">{eyebrow}</p>{/if}
			<div class="page-header-title">
				<h1>{title}</h1>
				{@render badge?.()}
			</div>
			{#if description}<p class="page-header-description">{description}</p>{/if}
		</div>
		{#if actions}<div class="page-header-actions">{@render actions()}</div>{/if}
	</div>
</header>

<style>
	.page-header {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
	}

	.page-header-row {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: var(--space-4);
	}

	.page-header-text {
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
		min-width: 0;
	}

	.page-header-title {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-3);

		& h1 {
			margin: 0;
			font-size: var(--size-2xl);
			font-weight: var(--weight-semibold);
			line-height: var(--leading-snug);
			letter-spacing: var(--tracking-tight);
		}
	}

	.page-header-description {
		max-width: 62ch;
		margin: 0;
		font-size: var(--size-sm);
		color: var(--text-secondary);
	}

	.page-header-actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
	}
</style>
