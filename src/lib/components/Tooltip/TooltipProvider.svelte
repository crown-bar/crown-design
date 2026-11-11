<script lang="ts">
	import { Tooltip as TooltipPrimitive } from 'bits-ui';
	import type { ComponentProps } from 'svelte';
	import { setTooltipProvider } from './context.js';

	type Props = ComponentProps<typeof TooltipPrimitive.Provider>;

	/*
	 * Wrap a group of tooltips (toolbar, icon row, whole app) in one Provider so
	 * they share the skip-delay window: once one tooltip has opened, moving to a
	 * neighbour opens it instantly, without re-running the delay or the enter
	 * animation.
	 */
	let { delayDuration = 120, skipDelayDuration = 300, children, ...rest }: Props = $props();

	setTooltipProvider();
</script>

<TooltipPrimitive.Provider {delayDuration} {skipDelayDuration} {...rest}>
	{@render children?.()}
</TooltipPrimitive.Provider>
