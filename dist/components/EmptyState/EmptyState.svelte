<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { Snippet } from 'svelte';

	interface Props extends HTMLAttributes<HTMLDivElement> {
		/** What's missing, in plain words: «Noch keine Schichten». */
		title: string;
		/** Why it's empty and what to do next. */
		description?: string;
		/** Optional line icon (16–24px, currentColor). */
		icon?: Snippet;
		/** The next step — usually one Button. */
		action?: Snippet;
		/** `inline` for inside a table or card, `page` for a whole empty view. */
		size?: 'inline' | 'page';
	}

	let {
		title,
		description,
		icon,
		action,
		size = 'inline',
		class: className = '',
		...rest
	}: Props = $props();
</script>

<div class="empty-state empty-state--{size}{className ? ' ' + className : ''}" {...rest}>
	{#if icon}
		<span class="empty-state-icon" aria-hidden="true">{@render icon()}</span>
	{/if}
	<p class="empty-state-title">{title}</p>
	{#if description}
		<p class="empty-state-description">{description}</p>
	{/if}
	{#if action}
		<div class="empty-state-action">{@render action()}</div>
	{/if}
</div>

<style>
	.empty-state {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		margin: 0 auto;
		max-width: 44ch;

		font-family: var(--font-sans);
	}

	.empty-state--inline {
		padding: var(--space-10) var(--space-6);
	}

	.empty-state--page {
		padding: var(--space-20) var(--space-6);
	}

	.empty-state-icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 40px;
		height: 40px;
		margin-bottom: var(--space-4);

		border: var(--border-hairline) solid var(--border-default);
		border-radius: var(--radius-sm);
		color: var(--text-secondary);

		& :global(svg) {
			width: 20px;
			height: 20px;
		}
	}

	.empty-state-title {
		margin: 0;
		font-size: var(--size-md);
		font-weight: var(--weight-semibold);
		line-height: var(--leading-snug);
		color: var(--text-primary);
	}

	.empty-state--page .empty-state-title {
		font-size: var(--size-lg);
	}

	.empty-state-description {
		margin: var(--space-2) 0 0;
		font-size: var(--size-sm);
		line-height: var(--leading-normal);
		color: var(--text-secondary);
		text-wrap: pretty;
	}

	.empty-state-action {
		margin-top: var(--space-6);
	}
</style>
