import { flip } from 'svelte/animate';
import { cubicIn, cubicOut, quintOut } from 'svelte/easing';
import type { AnimationConfig } from 'svelte/animate';
import type { TransitionConfig } from 'svelte/transition';

/*
 * Shared add/remove motion for chips inside multi-value fields (TagsInput,
 * Combobox multiple). Svelte transitions need numeric durations, so they are
 * read from the Crown motion tokens at run time — reduced motion is honoured
 * through the tokens (scale collapses to 1) plus an explicit check for flip.
 *
 * Local transitions (the Svelte 5 default) only run when an item is added to
 * or removed from an already-rendered list, never on initial render.
 */

function tokenMs(node: Element, name: string, fallback: number) {
	const raw = getComputedStyle(node).getPropertyValue(name).trim();
	const n = parseFloat(raw);
	if (Number.isNaN(n)) return fallback;
	return raw.endsWith('ms') ? n : raw.endsWith('s') ? n * 1000 : n;
}

function tokenNumber(node: Element, name: string, fallback: number) {
	const n = parseFloat(getComputedStyle(node).getPropertyValue(name));
	return Number.isNaN(n) ? fallback : n;
}

function reducedMotion() {
	return typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Chip enter: fade + scale up from --motion-scale-in (≈ --ease-out). */
export function chipIn(node: Element): TransitionConfig {
	const from = tokenNumber(node, '--motion-scale-in', 0.96);
	return {
		duration: tokenMs(node, '--duration-normal', 200),
		easing: cubicOut,
		css: (t) => `opacity: ${t}; scale: ${from + (1 - from) * t};`
	};
}

/** Chip exit: quicker fade + slight shrink (≈ --ease-in). */
export function chipOut(node: Element): TransitionConfig {
	const to = tokenNumber(node, '--motion-scale-in', 0.96);
	return {
		duration: tokenMs(node, '--duration-fast', 120),
		easing: cubicIn,
		css: (t) => `opacity: ${t}; scale: ${to + (1 - to) * t};`
	};
}

/** Neighbouring chips glide into the gap left by a removed one. */
export function chipFlip(node: Element, rects: { from: DOMRect; to: DOMRect }): AnimationConfig {
	return flip(node, rects, {
		duration: reducedMotion() ? 0 : tokenMs(node, '--duration-normal', 200),
		easing: quintOut
	});
}

/** Small inline affordance (e.g. a clear button) appearing/disappearing: opacity only. */
export function affordanceFade(node: Element): TransitionConfig {
	return {
		duration: tokenMs(node, '--duration-fast', 120),
		easing: cubicOut,
		css: (t) => `opacity: ${t};`
	};
}
