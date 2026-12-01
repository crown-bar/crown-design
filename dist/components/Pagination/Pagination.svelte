<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { labels } from '../../labels.js';

	interface Props extends Omit<HTMLAttributes<HTMLElement>, 'onchange'> {
		/** Current page, 1-based. */
		page?: number;
		pageCount: number;
		onPageChange?: (page: number) => void;
		/** Page numbers shown either side of the current one. */
		siblings?: number;
		size?: 'sm' | 'md';
		/** Accessible name of the nav landmark. */
		label?: string;
		previousLabel?: string;
		nextLabel?: string;
		/** Accessible name of each page button. */
		pageLabel?: (page: number) => string;
		/** Accessible text of the compact phone status, e.g. «Seite 3 von 12». */
		statusLabel?: (page: number, count: number) => string;
	}

	let {
		page = $bindable(1),
		pageCount,
		onPageChange,
		siblings = 1,
		size = 'md',
		label = labels.pagination,
		previousLabel = labels.previousPage,
		nextLabel = labels.nextPage,
		pageLabel = labels.page,
		statusLabel = labels.pageOf,
		class: className = '',
		...rest
	}: Props = $props();

	type Item = number | 'gap-start' | 'gap-end';

	const items = $derived.by<Item[]>(() => {
		const total = Math.max(1, pageCount);
		// first + last + current + siblings + 2 gaps
		const slots = siblings * 2 + 5;
		if (total <= slots) return Array.from({ length: total }, (_, i) => i + 1);

		const start = Math.max(2, page - siblings);
		const end = Math.min(total - 1, page + siblings);
		const out: Item[] = [1];
		if (start > 2) out.push('gap-start');
		for (let i = start; i <= end; i++) out.push(i);
		if (end < total - 1) out.push('gap-end');
		out.push(total);
		return out;
	});

	function go(p: number) {
		const next = Math.min(Math.max(1, p), Math.max(1, pageCount));
		if (next === page) return;
		page = next;
		onPageChange?.(next);
	}
</script>

<nav class="pagination pagination--{size}{className ? ' ' + className : ''}" aria-label={label} {...rest}>
	<button
		type="button"
		class="pagination-btn pagination-step"
		aria-label={previousLabel}
		disabled={page <= 1}
		onclick={() => go(page - 1)}
	>
		<svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
			<path d="M10 4L6 8L10 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
		</svg>
	</button>

	{#each items as item (item)}
		{#if typeof item === 'number'}
			<button
				type="button"
				class="pagination-btn"
				aria-label={pageLabel(item)}
				aria-current={item === page ? 'page' : undefined}
				onclick={() => go(item)}
			>
				{item}
			</button>
		{:else}
			<span class="pagination-gap" aria-hidden="true">…</span>
		{/if}
	{/each}

	<!-- Only shown on phones (number buttons hidden there); display:none elsewhere keeps it out of the a11y tree. -->
	<span class="pagination-status"
		><span aria-hidden="true">{page} / {pageCount}</span><span class="pagination-sr"
			>{statusLabel(page, pageCount)}</span
		></span
	>

	<button
		type="button"
		class="pagination-btn pagination-step"
		aria-label={nextLabel}
		disabled={page >= pageCount}
		onclick={() => go(page + 1)}
	>
		<svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
			<path d="M6 4L10 8L6 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
		</svg>
	</button>
</nav>

<style>
	.pagination {
		display: flex;
		align-items: center;
		gap: var(--space-1);
		font-family: var(--font-sans);
	}

	.pagination--sm {
		--pagination-size: var(--control-height-sm);
	}

	.pagination--md {
		--pagination-size: var(--control-height-md);
	}

	.pagination-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-width: var(--pagination-size);
		height: var(--pagination-size);
		padding: 0 var(--space-2);

		background: transparent;
		border: var(--border-hairline) solid transparent;
		border-radius: var(--radius-sm);

		font-family: inherit;
		font-size: var(--size-sm);
		font-variant-numeric: tabular-nums;
		color: var(--text-secondary);
		cursor: pointer;

		transition:
			background-color var(--duration-fast) var(--ease-standard),
			color var(--duration-fast) var(--ease-standard);

		&:hover:not(:disabled):not([aria-current]) {
			background: var(--surface-hover);
			color: var(--text-primary);
		}

		&:focus-visible {
			outline: var(--border-thick) solid var(--focus-ring);
			outline-offset: 1px;
		}

		&:disabled {
			opacity: var(--opacity-disabled);
			cursor: not-allowed;
		}

		&[aria-current='page'] {
			border-color: var(--action-primary);
			color: var(--text-primary);
			font-weight: var(--weight-semibold);
			cursor: default;
		}

		& svg {
			width: 16px;
			height: 16px;
		}
	}

	.pagination-gap {
		min-width: var(--space-6);
		text-align: center;
		font-size: var(--size-sm);
		color: var(--text-tertiary);
	}

	.pagination-sr {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	.pagination-status {
		position: relative;
		display: none;
		padding: 0 var(--space-2);
		font-size: var(--size-sm);
		font-variant-numeric: tabular-nums;
		color: var(--text-secondary);
	}

	/* Phones (below 560px): prev / «3 / 12» / next instead of a number run that would wrap or crowd. */
	@media (max-width: 559px) {
		.pagination-btn:not(.pagination-step),
		.pagination-gap {
			display: none;
		}

		.pagination-status {
			display: inline;
		}
	}

	/* Touch: every page button reaches the touch target. */
	@media (pointer: coarse) {
		.pagination {
			--pagination-size: var(--touch-target);
		}
	}
</style>
