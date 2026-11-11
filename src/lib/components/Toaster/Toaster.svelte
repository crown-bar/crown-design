<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { flip } from 'svelte/animate';
	import { cubicIn, cubicOut } from 'svelte/easing';
	import { onMount } from 'svelte';
	import Toast from '../Toast/Toast.svelte';
	import { toaster } from './toaster.svelte.js';

	type Position =
		| 'top-left'
		| 'top-center'
		| 'top-right'
		| 'bottom-left'
		| 'bottom-center'
		| 'bottom-right';

	interface Props extends HTMLAttributes<HTMLElement> {
		position?: Position;
		/** Maximum toasts shown at once; older ones leave first. */
		max?: number;
		/** Accessible name of the notification region. */
		label?: string;
	}

	let {
		position = 'bottom-right',
		max = 5,
		label = 'Notifications',
		class: className = '',
		...rest
	}: Props = $props();

	const edge = $derived(position.startsWith('top') ? 'top' : 'bottom');

	// Newest toast sits nearest the screen edge it enters from.
	const visible = $derived.by(() => {
		const latest = toaster.items.slice(-max);
		return edge === 'top' ? latest.toReversed() : latest;
	});

	// Pause auto-dismiss while the user is reading or interacting.
	let hovered = $state(false);
	let focused = $state(false);
	let hidden = $state(false);

	$effect(() => {
		if (hovered || focused || hidden) toaster.pause();
		else toaster.resume();
	});

	onMount(() => {
		const onVisibility = () => (hidden = document.visibilityState === 'hidden');
		onVisibility();
		document.addEventListener('visibilitychange', onVisibility);
		return () => document.removeEventListener('visibilitychange', onVisibility);
	});

	function handleFocusOut(event: FocusEvent) {
		const next = event.relatedTarget as Node | null;
		if (!next || !(event.currentTarget as HTMLElement).contains(next)) focused = false;
	}

	// Motion tokens are read from CSS so reduced-motion and theme overrides apply.
	function tokenMs(node: Element, name: string, fallback: number) {
		const raw = getComputedStyle(node).getPropertyValue(name).trim();
		const n = parseFloat(raw);
		if (Number.isNaN(n)) return fallback;
		return raw.endsWith('ms') ? n : raw.endsWith('s') ? n * 1000 : fallback;
	}

	function prefersReducedMotion() {
		return matchMedia('(prefers-reduced-motion: reduce)').matches;
	}

	/** Exit: fade with a slight shrink. Neighbours reflow via `move` meanwhile. */
	function leave(node: Element) {
		const scaleTo = parseFloat(getComputedStyle(node).getPropertyValue('--motion-scale-in')) || 1;
		return {
			duration: tokenMs(node, '--duration-fast', 120),
			easing: cubicIn,
			css: (t: number) => `opacity: ${t}; scale: ${scaleTo + (1 - scaleTo) * t};`
		};
	}

	function move(node: Element, fromTo: { from: DOMRect; to: DOMRect }) {
		return flip(node, fromTo, {
			duration: prefersReducedMotion() ? 0 : tokenMs(node, '--duration-normal', 200),
			easing: cubicOut
		});
	}
</script>

<section
	class="toaster toaster--{position}{className ? ' ' + className : ''}"
	data-edge={edge}
	aria-label={label}
	{...rest}
>
	<ol
		class="toaster-list"
		aria-live="polite"
		onpointerenter={() => (hovered = true)}
		onpointerleave={() => (hovered = false)}
		onfocusin={() => (focused = true)}
		onfocusout={handleFocusOut}
	>
		{#each visible as item (item.id)}
			<li
				class="toaster-item"
				animate:move
				out:leave
			>
				<Toast
					role={undefined}
					tone={item.tone}
					title={item.title}
					description={item.description}
					icon={item.icon}
					onclose={item.dismissible ? () => toaster.dismiss(item.id) : undefined}
				/>
			</li>
		{/each}
	</ol>
</section>

<style>
	.toaster {
		position: fixed;
		z-index: var(--z-toast);
		width: 360px;
		max-width: calc(100vw - 2 * var(--space-4));
		pointer-events: none;
	}

	.toaster--top-left,
	.toaster--top-center,
	.toaster--top-right {
		top: var(--space-6);
	}

	.toaster--bottom-left,
	.toaster--bottom-center,
	.toaster--bottom-right {
		bottom: var(--space-6);
	}

	.toaster--top-left,
	.toaster--bottom-left {
		left: var(--space-6);
	}

	.toaster--top-right,
	.toaster--bottom-right {
		right: var(--space-6);
	}

	.toaster--top-center,
	.toaster--bottom-center {
		left: 50%;
		translate: -50% 0;
	}

	.toaster-list {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
		margin: 0;
		padding: 0;
		list-style: none;
		/* The list (not the fixed region) catches the pointer, so hover-pause
		   spans the gaps between toasts without blocking the page elsewhere. */
		pointer-events: auto;
	}

	.toaster-item {
		/* Slides in from the edge the stack is anchored to. */
		--_toaster-enter-shift: var(--motion-shift-md);
		animation: toaster-enter var(--duration-normal) var(--ease-out);
	}

	.toaster[data-edge='top'] .toaster-item {
		--_toaster-enter-shift: calc(var(--motion-shift-md) * -1);
	}

	.toaster-item :global(.toast) {
		width: 100%;
	}

	@keyframes toaster-enter {
		from {
			opacity: 0;
			translate: 0 var(--_toaster-enter-shift);
		}
	}

	@media (max-width: 640px) {
		.toaster {
			left: var(--space-4);
			right: var(--space-4);
			width: auto;
			max-width: none;
			translate: none;
		}

		.toaster--top-left,
		.toaster--top-center,
		.toaster--top-right {
			top: var(--space-4);
		}

		.toaster--bottom-left,
		.toaster--bottom-center,
		.toaster--bottom-right {
			bottom: var(--space-4);
		}
	}
</style>
