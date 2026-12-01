import type { HTMLAnchorAttributes } from 'svelte/elements';
import type { Snippet } from 'svelte';
interface Props extends HTMLAnchorAttributes {
    href: string;
    /** The current page. Sets aria-current="page". */
    active?: boolean;
    /** 16px line icon. */
    icon?: Snippet;
    /** Trailing count or Badge. */
    trailing?: Snippet;
}
declare const AppShellNavItem: import("svelte").Component<Props, {}, "">;
type AppShellNavItem = ReturnType<typeof AppShellNavItem>;
export default AppShellNavItem;
