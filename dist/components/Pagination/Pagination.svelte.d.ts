import type { HTMLAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLAttributes<HTMLElement>, 'onchange'> {
    /** Current page, 1-based. */
    page?: number;
    pageCount: number;
    onPageChange?: (page: number) => void;
    /** Page numbers shown either side of the current one. */
    siblings?: number;
    size?: 'sm' | 'md';
    /** Accessible name of the nav landmark. */
    label?: string;
    previousLabel?: string;
    nextLabel?: string;
    /** Accessible name of each page button. */
    pageLabel?: (page: number) => string;
    /** Accessible text of the compact phone status, e.g. «Seite 3 von 12». */
    statusLabel?: (page: number, count: number) => string;
}
declare const Pagination: import("svelte").Component<Props, {}, "page">;
type Pagination = ReturnType<typeof Pagination>;
export default Pagination;
