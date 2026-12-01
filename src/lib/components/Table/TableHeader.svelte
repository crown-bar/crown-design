<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { useTableRole } from './context.js';

	let { class: className = '', children, ...rest }: HTMLAttributes<HTMLTableSectionElement> =
		$props();

	const role = useTableRole('rowgroup');
</script>

<thead
	role={role()}
	class="table-header{className ? ' ' + className : ''}"
	{...rest}
>
	{@render children?.()}
</thead>
