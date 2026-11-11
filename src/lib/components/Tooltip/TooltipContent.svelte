<script lang="ts">
	import { Tooltip as TooltipPrimitive } from 'bits-ui';
	import type { ComponentProps } from 'svelte';

	type Props = ComponentProps<typeof TooltipPrimitive.Content>;

	let { sideOffset = 8, class: className = '', children, ...rest }: Props = $props();
</script>

<TooltipPrimitive.Portal>
	<TooltipPrimitive.Content
		class="tooltip-content{className ? ' ' + className : ''}"
		{sideOffset}
		{...rest}
	>
		{@render children?.()}
	</TooltipPrimitive.Content>
</TooltipPrimitive.Portal>

<style>
	:global(.tooltip-content) {
		z-index: var(--z-popover);

		font-family: var(--font-sans);
		font-size: var(--size-2xs);
		font-weight: var(--weight-medium);
		letter-spacing: 0.01em;
		color: var(--text-inverse);
		white-space: nowrap;

		background: var(--surface-inverse);
		padding: 5px 9px;
		border-radius: var(--radius-sm);
		box-shadow: var(--shadow-md);
		pointer-events: none;

		/* Quick fade with a tiny drift away from the trigger — the shared panel
		   enter from styles/motion.css, compressed to --duration-fast. When the
		   pointer moves between tooltips inside the skip-delay window Bits marks
		   the content 'instant-open' and it appears without animating. */
		transform-origin: var(--bits-floating-transform-origin);
		animation: var(--crown-panel-enter);
		animation-duration: var(--duration-fast);
	}

	:global(.tooltip-content[data-state='instant-open']) {
		animation: none;
	}

	:global(.tooltip-content[data-ending-style]) {
		opacity: 0;
		animation: none;
		transition: opacity var(--duration-instant) var(--ease-in);
	}
</style>
