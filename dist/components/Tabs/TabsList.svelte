<script lang="ts">
	import { Tabs as TabsPrimitive } from 'bits-ui';
	import { untrack, type ComponentProps } from 'svelte';

	type Props = ComponentProps<typeof TabsPrimitive.List>;

	let { ref = $bindable(null), class: className = '', children, ...rest }: Props = $props();

	// Sliding active indicator. Until it has measured (SSR, first paint) the
	// active trigger's own border shows, so there is never a frame without one.
	let indicator = $state<{ x: number; y: number; w: number; h: number } | null>(null);
	let vertical = $state(false);
	// Only travel when the active tab changes — resizes and first paint snap.
	let animate = $state(false);

	$effect(() => {
		const list = ref;
		if (!list) return;

		let activeEl: HTMLElement | null = null;

		const measure = () => {
			const active = list.querySelector<HTMLElement>('[role="tab"][data-state="active"]');
			if (!active || active.offsetWidth === 0) {
				indicator = null;
				activeEl = null;
				return;
			}
			vertical = list.getAttribute('data-orientation') === 'vertical';
			animate = indicator !== null && activeEl !== null && active !== activeEl;
			activeEl = active;
			indicator = vertical
				? { x: active.offsetLeft + active.offsetWidth, y: active.offsetTop, w: 0, h: active.offsetHeight }
				: { x: active.offsetLeft, y: active.offsetTop + active.offsetHeight, w: active.offsetWidth, h: 0 };
		};

		const resizeObserver = new ResizeObserver(measure);
		const observeTriggers = () => {
			resizeObserver.disconnect();
			resizeObserver.observe(list);
			list.querySelectorAll('[role="tab"]').forEach((el) =>
				resizeObserver.observe(el, { box: 'border-box' })
			);
		};

		const mutationObserver = new MutationObserver((records) => {
			if (records.some((r) => r.type === 'childList')) observeTriggers();
			measure();
		});
		mutationObserver.observe(list, {
			subtree: true,
			childList: true,
			attributes: true,
			attributeFilter: ['data-state', 'data-orientation']
		});

		observeTriggers();
		untrack(measure);

		return () => {
			resizeObserver.disconnect();
			mutationObserver.disconnect();
		};
	});
</script>

<TabsPrimitive.List
	bind:ref
	class="tabs-list{className ? ' ' + className : ''}"
	data-indicator={indicator ? true : undefined}
	{...rest}
>
	{@render children?.()}
	{#if indicator}
		<span
			class="tabs-indicator"
			aria-hidden="true"
			data-vertical={vertical ? true : undefined}
			data-animate={animate ? true : undefined}
			style:--_tabs-x="{indicator.x}px"
			style:--_tabs-y="{indicator.y}px"
			style:--_tabs-size={vertical ? indicator.h : indicator.w}
		></span>
	{/if}
</TabsPrimitive.List>

<style>
	:global(.tabs-list) {
		position: relative;
		display: flex;
		gap: var(--space-1);
		border-bottom: var(--border-hairline) solid var(--border-subtle);
	}

	:global(.tabs-list[data-orientation='vertical']) {
		flex-direction: column;
		border-bottom: none;
		border-right: var(--border-hairline) solid var(--border-subtle);
		padding-right: var(--space-1);
	}

	/* A 1px bar scaled to the trigger's size: compositor-only travel. */
	.tabs-indicator {
		position: absolute;
		top: 0;
		left: 0;
		width: 1px;
		height: var(--border-thick);
		background: var(--action-primary);
		pointer-events: none;
		transform-origin: 0 0;
		transform: translate(var(--_tabs-x), calc(var(--_tabs-y) - var(--border-thick)))
			scaleX(var(--_tabs-size));
	}

	.tabs-indicator[data-vertical] {
		width: var(--border-thick);
		height: 1px;
		transform: translate(calc(var(--_tabs-x) - var(--border-thick)), var(--_tabs-y))
			scaleY(var(--_tabs-size));
	}

	.tabs-indicator[data-animate] {
		transition: transform var(--duration-slow) var(--ease-standard);
	}

	@media (prefers-reduced-motion: reduce) {
		.tabs-indicator[data-animate] {
			transition: none;
		}
	}
</style>
