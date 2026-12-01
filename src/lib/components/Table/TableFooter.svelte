<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { useTableRole } from './context.js';

	let { class: className = '', children, ...rest }: HTMLAttributes<HTMLTableSectionElement> =
		$props();

	const role = useTableRole('rowgroup');
</script>

<!-- Totals row: weight carries it, not colour. -->
<tfoot
	role={role()}
	class="table-footer{className ? ' ' + className : ''}"
	{...rest}
>
	{@render children?.()}
</tfoot>

<style>
	.table-footer :global(td),
	.table-footer :global(th) {
		border-top: var(--border-hairline) solid var(--border-default);
		border-bottom: none;
		font-weight: var(--weight-semibold);
		background: var(--surface-sunken);
	}
</style>
