import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLTableRowElement> {
    /** Highlight as the selected row. Say so in the row's content too (e.g. a checked Checkbox). */
    selected?: boolean;
    /** Row is clickable: shows hover feedback. Put the real link/button inside a cell. */
    interactive?: boolean;
}
declare const TableRow: import("svelte").Component<Props, {}, "">;
type TableRow = ReturnType<typeof TableRow>;
export default TableRow;
