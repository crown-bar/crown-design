import { getContext, setContext } from 'svelte';
const KEY = Symbol('crown-app-shell');
export function setAppShellContext(ctx) {
    setContext(KEY, ctx);
}
export function getAppShellContext() {
    return getContext(KEY);
}
