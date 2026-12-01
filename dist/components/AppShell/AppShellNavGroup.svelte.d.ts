import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLDivElement> {
    /** Group heading, e.g. «Personal», «Events». Omit for an unlabelled group. */
    label?: string;
}
declare const AppShellNavGroup: import("svelte").Component<Props, {}, "">;
type AppShellNavGroup = ReturnType<typeof AppShellNavGroup>;
export default AppShellNavGroup;
