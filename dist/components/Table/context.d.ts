export interface TableContext {
    /** True when the table may restack into label/value rows on narrow containers. */
    readonly stack: boolean;
}
export declare function setTableContext(ctx: TableContext): void;
/**
 * ARIA role to restate on a table part. Only set when the table can stack:
 * a `display: block` table loses its native semantics in Safari, so the
 * roles have to be written out. Outside stacking they would be redundant.
 */
export declare function useTableRole(role: string): () => string | undefined;
