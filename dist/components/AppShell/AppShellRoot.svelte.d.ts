import type { HTMLAttributes } from 'svelte/elements';
import type { Snippet } from 'svelte';
interface Props extends HTMLAttributes<HTMLDivElement> {
    /** Navigation — usually an `AppShell.Nav`. Rendered in the sidebar, and in a sheet on phones. */
    sidebar: Snippet;
    /** App name or logo, top of the sidebar and in the phone top bar. */
    brand?: Snippet;
    /** Right-hand side of the top bar: user menu, actions. */
    header?: Snippet;
    /** Bottom of the sidebar: account, settings, version. */
    sidebarFooter?: Snippet;
    /** Accessible name of the phone menu button. */
    menuLabel?: string;
    /** Accessible name of the phone navigation sheet. */
    navLabel?: string;
    /** Text of the skip link (first Tab stop). */
    skipLabel?: string;
}
declare const AppShellRoot: import("svelte").Component<Props, {}, "">;
type AppShellRoot = ReturnType<typeof AppShellRoot>;
export default AppShellRoot;
