import { getContext, setContext } from 'svelte';
const KEY = Symbol('crown-table');
export function setTableContext(ctx) {
    setContext(KEY, ctx);
}
/**
 * ARIA role to restate on a table part. Only set when the table can stack:
 * a `display: block` table loses its native semantics in Safari, so the
 * roles have to be written out. Outside stacking they would be redundant.
 */
export function useTableRole(role) {
    const ctx = getContext(KEY);
    return () => (ctx?.stack ? role : undefined);
}
