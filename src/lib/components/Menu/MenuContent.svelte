<script lang="ts">
	import { DropdownMenu as MenuPrimitive } from 'bits-ui';
	import type { ComponentProps } from 'svelte';

	interface Props extends ComponentProps<typeof MenuPrimitive.Content> {
		/** Menu width in px (or any CSS width value). */
		width?: number | string;
	}

	let {
		side = 'bottom',
		align = 'start',
		sideOffset = 6,
		width = 200,
		class: className = '',
		children,
		...rest
	}: Props = $props();

	const widthValue = $derived(typeof width === 'number' ? `${width}px` : width);
</script>

<MenuPrimitive.Portal>
	<MenuPrimitive.Content
		class="menu-content{className ? ' ' + className : ''}"
		{side}
		{align}
		{sideOffset}
		style="--menu-width: {widthValue};"
		{...rest}
	>
		{@render children?.()}
	</MenuPrimitive.Content>
</MenuPrimitive.Portal>

<style>
	:global(.menu-content) {
		display: flex;
		flex-direction: column;
		width: var(--menu-width, 200px);
		padding: 6px;
		z-index: var(--z-popover);

		background: var(--surface-card);
		border: var(--border-hairline) solid var(--border-subtle);
		border-radius: var(--radius-md);
		box-shadow: var(--shadow-lg);

		/* Panel motion — shared enter in styles/motion.css (keyframes, so a
		   panel that flips side drifts from the side it actually landed on). */
		transform-origin: var(--bits-floating-transform-origin);
		animation: var(--crown-panel-enter);
	}

	:global(.menu-content[data-ending-style]) {
		opacity: 0;
		scale: calc((1 + var(--motion-scale-in)) / 2);
		animation: none;
		transition:
			opacity var(--duration-fast) var(--ease-in),
			scale var(--duration-fast) var(--ease-in);
	}
</style>
