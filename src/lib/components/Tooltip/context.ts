import { getContext, hasContext, setContext } from 'svelte';

const KEY = Symbol('crown-tooltip-provider');

/** Marks that a Crown `Tooltip.Provider` is present above this point. */
export function setTooltipProvider() {
	setContext(KEY, true);
}

/** True when a Crown `Tooltip.Provider` wraps this component. */
export function hasTooltipProvider(): boolean {
	return hasContext(KEY) && getContext<boolean>(KEY) === true;
}
