import type { HTMLThAttributes } from 'svelte/elements';
type Align = 'start' | 'center' | 'end';
type Sort = 'ascending' | 'descending' | 'none';
interface Props extends Omit<HTMLThAttributes, 'align'> {
    /** Use `end` for numbers and amounts so they line up with their cells. */
    align?: Align;
    /** Makes the header a sort button. `none` = sortable but unsorted. */
    sort?: Sort;
    onsort?: () => void;
}
declare const TableHead: import("svelte").Component<Props, {}, "">;
type TableHead = ReturnType<typeof TableHead>;
export default TableHead;
