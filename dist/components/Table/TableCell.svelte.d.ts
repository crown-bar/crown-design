import type { HTMLTdAttributes } from 'svelte/elements';
type Align = 'start' | 'center' | 'end';
interface Props extends Omit<HTMLTdAttributes, 'align'> {
    align?: Align;
    /** Tabular, right-aligned figures — for amounts, hours, counts. */
    numeric?: boolean;
    /** Secondary text colour, for metadata columns. */
    muted?: boolean;
    /** Let long text wrap. Off by default: rows stay one line and the table scrolls sideways on narrow screens. */
    wrap?: boolean;
    /** Column name shown beside the value when a `stack` table restacks on a narrow screen (usually the column's header text). Not shown in the normal table layout. */
    label?: string;
    /** Row title when a `stack` table restacks: shown first, on its own line, without a label. Usually the name column. */
    primary?: boolean;
}
declare const TableCell: import("svelte").Component<Props, {}, "">;
type TableCell = ReturnType<typeof TableCell>;
export default TableCell;
