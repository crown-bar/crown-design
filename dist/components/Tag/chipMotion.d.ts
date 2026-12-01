import type { AnimationConfig } from 'svelte/animate';
import type { TransitionConfig } from 'svelte/transition';
/** Chip enter: fade + scale up from --motion-scale-in (≈ --ease-out). */
export declare function chipIn(node: Element): TransitionConfig;
/** Chip exit: quicker fade + slight shrink (≈ --ease-in). */
export declare function chipOut(node: Element): TransitionConfig;
/** Neighbouring chips glide into the gap left by a removed one. */
export declare function chipFlip(node: Element, rects: {
    from: DOMRect;
    to: DOMRect;
}): AnimationConfig;
/** Small inline affordance (e.g. a clear button) appearing/disappearing: opacity only. */
export declare function affordanceFade(node: Element): TransitionConfig;
