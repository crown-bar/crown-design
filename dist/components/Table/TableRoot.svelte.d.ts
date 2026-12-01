import type { HTMLTableAttributes } from 'svelte/elements';
type Density = 'compact' | 'default';
interface Props extends HTMLTableAttributes {
    /** Row height: `compact` (36px) for dense data entry, `default` (44px, touch-safe). */
    density?: Density;
    /** Keep the header row visible while the body scrolls (set a max-height via `class`/style on the wrapper). */
    stickyHeader?: boolean;
    /** Names the table's scroll area, making it a keyboard-focusable region so overflowing columns can be scrolled without a mouse. */
    label?: string;
    /** Outer wrapper class — the wrapper scrolls horizontally on narrow screens. */
    wrapperClass?: string;
    /**
     * Below 30rem of available width, restack each row into a block: the `primary`
     * cell as its title, every other cell as a label/value line (give cells a `label`).
     * The header row is hidden there, so sorting needs its own control on phones.
     * Off by default: the table scrolls sideways instead.
     */
    stack?: boolean;
}
declare const TableRoot: import("svelte").Component<Props, {}, "">;
type TableRoot = ReturnType<typeof TableRoot>;
export default TableRoot;
