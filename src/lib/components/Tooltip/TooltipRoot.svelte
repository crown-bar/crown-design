<script lang="ts">
	import { Tooltip as TooltipPrimitive } from 'bits-ui';
	import type { ComponentProps } from 'svelte';
	import { hasTooltipProvider } from './context.js';

	type Props = ComponentProps<typeof TooltipPrimitive.Root>;

	let { open = $bindable(false), delayDuration, ...rest }: Props = $props();

	// Standalone tooltips get their own Provider. Inside a shared Crown
	// `Tooltip.Provider` we defer to it, so neighbouring tooltips share the
	// skip-delay window instead of each one re-running the delay.
	const standalone = !hasTooltipProvider();
</script>

{#if standalone}
	<TooltipPrimitive.Provider delayDuration={delayDuration ?? 120}>
		<TooltipPrimitive.Root bind:open {delayDuration} {...rest} />
	</TooltipPrimitive.Provider>
{:else}
	<TooltipPrimitive.Root bind:open {delayDuration} {...rest} />
{/if}
