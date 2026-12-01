<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { useTableRole } from './context.js';

	interface Props extends HTMLAttributes<HTMLTableRowElement> {
		/** Highlight as the selected row. Say so in the row's content too (e.g. a checked Checkbox). */
		selected?: boolean;
		/** Row is clickable: shows hover feedback. Put the real link/button inside a cell. */
		interactive?: boolean;
	}

	let {
		selected = false,
		interactive = false,
		class: className = '',
		children,
		...rest
	}: Props = $props();

	const role = useTableRole('row');
</script>

<tr
	role={role()}
	class="table-row{className ? ' ' + className : ''}"
	data-selected={selected ? true : undefined}
	data-interactive={interactive ? true : undefined}
	{...rest}
>
	{@render children?.()}
</tr>

<style>
	.table-row {
		transition: background-color var(--duration-fast) var(--ease-standard);
	}

	.table-row[data-interactive] {
		cursor: pointer;
	}

	:global(tbody) > .table-row[data-interactive]:hover {
		background: var(--surface-hover);
	}

	.table-row[data-selected] {
		background: var(--surface-active);
	}
</style>
