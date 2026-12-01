import { getContext, setContext } from 'svelte';

const KEY = Symbol('crown-table');

export interface TableContext {
	/** True when the table may restack into label/value rows on narrow containers. */
	readonly stack: boolean;
}

export function setTableContext(ctx: TableContext) {
	setContext(KEY, ctx);
}

/**
 * ARIA role to restate on a table part. Only set when the table can stack:
 * a `display: block` table loses its native semantics in Safari, so the
 * roles have to be written out. Outside stacking they would be redundant.
 */
export function useTableRole(role: string) {
	const ctx = getContext<TableContext | undefined>(KEY);
	return () => (ctx?.stack ? role : undefined);
}
