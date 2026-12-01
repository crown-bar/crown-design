<script lang="ts">
	import type { HTMLTableAttributes } from 'svelte/elements';
	import { setTableContext } from './context.js';

	type Density = 'compact' | 'default';

	interface Props extends HTMLTableAttributes {
		/** Row height: `compact` (36px) for dense data entry, `default` (44px, touch-safe). */
		density?: Density;
		/** Keep the header row visible while the body scrolls (set a max-height via `class`/style on the wrapper). */
		stickyHeader?: boolean;
		/** Names the table's scroll area, making it a keyboard-focusable region so overflowing columns can be scrolled without a mouse. */
		label?: string;
		/** Outer wrapper class — the wrapper scrolls horizontally on narrow screens. */
		wrapperClass?: string;
		/**
		 * Below 30rem of available width, restack each row into a block: the `primary`
		 * cell as its title, every other cell as a label/value line (give cells a `label`).
		 * The header row is hidden there, so sorting needs its own control on phones.
		 * Off by default: the table scrolls sideways instead.
		 */
		stack?: boolean;
	}

	let {
		density = 'default',
		stickyHeader = false,
		label,
		wrapperClass = '',
		stack = false,
		class: className = '',
		children,
		...rest
	}: Props = $props();

	setTableContext({
		get stack() {
			return stack;
		}
	});
</script>

<!-- A labelled scroll region must be focusable so keyboard users can scroll overflowing columns (WCAG 2.1.1). -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div
	class="table-wrapper{wrapperClass ? ' ' + wrapperClass : ''}"
	data-sticky={stickyHeader ? true : undefined}
	data-stack={stack ? true : undefined}
	role={label ? 'region' : undefined}
	aria-label={label}
	tabindex={label ? 0 : undefined}
>
	<table
		role={stack ? 'table' : undefined}
		class="table table--{density}{className ? ' ' + className : ''}"
		{...rest}
	>
		{@render children?.()}
	</table>
</div>

<style>
	.table-wrapper {
		width: 100%;
		overflow-x: auto;
		scrollbar-color: var(--border-strong) transparent;
		scrollbar-width: thin;
		border: var(--border-hairline) solid var(--border-subtle);
		border-radius: var(--radius-md);
		background: var(--surface-card);
	}

	.table-wrapper:focus-visible {
		outline: var(--border-thick) solid var(--focus-ring);
		outline-offset: 2px;
	}

	.table-wrapper[data-sticky] {
		overflow-y: auto;
	}

	.table {
		width: 100%;
		border-collapse: separate;
		border-spacing: 0;

		font-family: var(--font-sans);
		font-size: var(--size-sm);
		color: var(--text-primary);
	}

	.table--compact {
		--table-row-height: var(--table-row-compact);
		--table-cell-x: var(--space-3);
	}

	.table--default {
		--table-row-height: var(--touch-target);
		--table-cell-x: var(--space-4);
	}

	.table-wrapper[data-sticky] .table :global(thead th) {
		position: sticky;
		top: 0;
		z-index: 1;
	}

	/* Stacked layout. Width-driven, so a table in a narrow panel stacks too.
	   A phone can't show five columns without hiding most of them; each row
	   becomes a block instead: title first, then label/value lines with the
	   values right-aligned so amounts still line up down the list. */
	.table-wrapper[data-stack] {
		container: crown-table / inline-size;
	}

	@container crown-table (width < 30rem) {
		.table-wrapper[data-stack] {
			overflow-x: visible;
		}

		.table,
		.table :global(tbody),
		.table :global(tfoot),
		.table :global(tr),
		.table :global(td) {
			display: block;
		}

		/* The column headers move into each cell's label. */
		.table :global(thead) {
			display: none;
		}

		.table :global(tr) {
			padding: var(--space-3) var(--space-4);
			border-bottom: var(--border-hairline) solid var(--border-subtle);
		}

		.table :global(tbody tr:last-child) {
			border-bottom: none;
		}

		.table :global(tfoot tr) {
			border-top: var(--border-hairline) solid var(--border-default);
			background: var(--surface-sunken);
		}

		.table :global(td) {
			display: flex;
			align-items: baseline;
			justify-content: space-between;
			gap: var(--space-4);
			height: auto;
			padding: var(--space-1) 0;
			border: none;
			text-align: right;
			white-space: normal;
		}

		/* Compact tables keep their density when stacked. */
		.table--compact :global(td) {
			padding: 2px 0;
		}

		/* Beats TableFooter's per-cell rule: the block carries the border now. */
		.table-wrapper[data-stack] .table :global(tfoot td) {
			border: none;
		}

		/* An empty cell would leave a blank line in the block. */
		.table :global(td:empty) {
			display: none;
		}

		.table :global(td[data-primary]) {
			display: block;
			padding-bottom: var(--space-2);
			text-align: left;
			font-size: var(--size-md);
			font-weight: var(--weight-medium);
			color: var(--text-primary);
		}

		.table :global(.table-cell-label) {
			display: block;
			flex: none;
			text-align: left;
			font-size: var(--size-sm);
			font-weight: var(--weight-regular);
			color: var(--text-secondary);
		}

		.table :global(.table-cell-value) {
			min-width: 0;
		}
	}
</style>
