<script lang="ts">
	import type { HTMLThAttributes } from 'svelte/elements';
	import { useTableRole } from './context.js';

	type Align = 'start' | 'center' | 'end';
	type Sort = 'ascending' | 'descending' | 'none';

	interface Props extends Omit<HTMLThAttributes, 'align'> {
		/** Use `end` for numbers and amounts so they line up with their cells. */
		align?: Align;
		/** Makes the header a sort button. `none` = sortable but unsorted. */
		sort?: Sort;
		onsort?: () => void;
	}

	let {
		align = 'start',
		sort,
		onsort,
		scope = 'col',
		class: className = '',
		children,
		...rest
	}: Props = $props();

	const role = useTableRole('columnheader');
</script>

<th
	role={role()}
	class="table-head table-head--{align}{className ? ' ' + className : ''}"
	{scope}
	aria-sort={sort && sort !== 'none' ? sort : undefined}
	{...rest}
>
	{#if sort}
		<button type="button" class="table-sort" data-sort={sort} onclick={onsort}>
			{@render children?.()}
			<svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
				<path
					class="table-sort-up"
					d="M5 6.5L8 3.5L11 6.5"
					stroke="currentColor"
					stroke-width="1.5"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
				<path
					class="table-sort-down"
					d="M5 9.5L8 12.5L11 9.5"
					stroke="currentColor"
					stroke-width="1.5"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
			</svg>
		</button>
	{:else}
		{@render children?.()}
	{/if}
</th>

<style>
	.table-head {
		height: var(--table-row-height, var(--table-row-default));
		padding: 0 var(--table-cell-x, var(--space-4));

		background: var(--surface-card);
		border-bottom: var(--border-hairline) solid var(--border-default);

		font-size: var(--size-xs);
		font-weight: var(--weight-medium);
		color: var(--text-secondary);
		white-space: nowrap;
		vertical-align: middle;
	}

	.table-head--start {
		text-align: left;
	}

	.table-head--center {
		text-align: center;
	}

	.table-head--end {
		text-align: right;
	}

	.table-sort {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1);
		margin: 0 calc(var(--space-1) * -1);
		padding: var(--space-1);

		background: transparent;
		border: none;
		border-radius: var(--radius-xs);
		font: inherit;
		color: inherit;
		cursor: pointer;

		&:hover {
			color: var(--text-primary);
		}

		&:focus-visible {
			outline: var(--border-thick) solid var(--focus-ring);
			outline-offset: 1px;
		}

		& svg {
			flex: none;
			width: 14px;
			height: 14px;
		}
	}

	.table-head--end .table-sort {
		flex-direction: row-reverse;
	}

	/* Both chevrons faint when unsorted; the active direction goes full strength. */
	.table-sort-up,
	.table-sort-down {
		opacity: 0.35;
	}

	.table-sort[data-sort='ascending'] .table-sort-up,
	.table-sort[data-sort='descending'] .table-sort-down {
		opacity: 1;
	}

	.table-sort[data-sort='ascending'],
	.table-sort[data-sort='descending'] {
		color: var(--text-primary);
	}

	/* Touch: grow the sort button's hit area to the full touch target. */
	@media (pointer: coarse) {
		.table-sort {
			position: relative;
		}

		.table-sort::after {
			content: '';
			position: absolute;
			left: 50%;
			top: 50%;
			min-width: 100%;
			width: var(--touch-target);
			height: var(--touch-target);
			translate: -50% -50%;
		}
	}
</style>
