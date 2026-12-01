<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { useTableRole } from './context.js';

	let { class: className = '', children, ...rest }: HTMLAttributes<HTMLTableSectionElement> =
		$props();

	const role = useTableRole('rowgroup');
</script>

<tbody
	role={role()}
	class="table-body{className ? ' ' + className : ''}"
	{...rest}
>
	{@render children?.()}
</tbody>

<style>
	.table-body :global(tr:last-child > *) {
		border-bottom: none;
	}
</style>
