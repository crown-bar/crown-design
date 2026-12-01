<script lang="ts">
	import type { HTMLTdAttributes } from 'svelte/elements';
	import { useTableRole } from './context.js';

	type Align = 'start' | 'center' | 'end';

	interface Props extends Omit<HTMLTdAttributes, 'align'> {
		align?: Align;
		/** Tabular, right-aligned figures — for amounts, hours, counts. */
		numeric?: boolean;
		/** Secondary text colour, for metadata columns. */
		muted?: boolean;
		/** Let long text wrap. Off by default: rows stay one line and the table scrolls sideways on narrow screens. */
		wrap?: boolean;
		/** Column name shown beside the value when a `stack` table restacks on a narrow screen (usually the column's header text). Not shown in the normal table layout. */
		label?: string;
		/** Row title when a `stack` table restacks: shown first, on its own line, without a label. Usually the name column. */
		primary?: boolean;
	}

	let {
		align,
		numeric = false,
		muted = false,
		wrap = false,
		label,
		primary = false,
		class: className = '',
		children,
		...rest
	}: Props = $props();

	const resolved = $derived(align ?? (numeric ? 'end' : 'start'));
	const role = useTableRole('cell');
</script>

<td
	role={role()}
	class="table-cell table-cell--{resolved}{className ? ' ' + className : ''}"
	data-primary={primary ? true : undefined}
	data-numeric={numeric ? true : undefined}
	data-muted={muted ? true : undefined}
	data-wrap={wrap ? true : undefined}
	{...rest}
>
	{#if label}
		<!-- Shown only in the stacked layout, where the column header is hidden. -->
		<span class="table-cell-label">{label}</span>
		<span class="table-cell-value">{@render children?.()}</span>
	{:else}
		{@render children?.()}
	{/if}
</td>

<style>
	.table-cell {
		height: var(--table-row-height, var(--table-row-default));
		padding: 0 var(--table-cell-x, var(--space-4));
		border-bottom: var(--border-hairline) solid var(--border-subtle);
		vertical-align: middle;
		white-space: nowrap;
	}

	.table-cell[data-wrap] {
		white-space: normal;
	}

	.table-cell--start {
		text-align: left;
	}

	.table-cell--center {
		text-align: center;
	}

	.table-cell--end {
		text-align: right;
	}

	.table-cell[data-numeric] {
		font-variant-numeric: tabular-nums;
		white-space: nowrap;
	}

	.table-cell[data-muted] {
		color: var(--text-secondary);
	}

	/* Normal table layout: the label belongs to the stacked layout only. */
	.table-cell-label {
		display: none;
	}
</style>
