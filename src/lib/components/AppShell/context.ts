import { getContext, setContext } from 'svelte';

const KEY = Symbol('crown-app-shell');

export interface AppShellContext {
	/** Close the mobile navigation sheet (no-op on desktop). */
	closeNav: () => void;
}

export function setAppShellContext(ctx: AppShellContext) {
	setContext(KEY, ctx);
}

export function getAppShellContext(): AppShellContext | undefined {
	return getContext<AppShellContext | undefined>(KEY);
}
