import type { HTMLAttributes } from 'svelte/elements';
import type { Snippet } from 'svelte';
interface Props extends HTMLAttributes<HTMLDivElement> {
    /** What's missing, in plain words: «Noch keine Schichten». */
    title: string;
    /** Why it's empty and what to do next. */
    description?: string;
    /** Optional line icon (16–24px, currentColor). */
    icon?: Snippet;
    /** The next step — usually one Button. */
    action?: Snippet;
    /** `inline` for inside a table or card, `page` for a whole empty view. */
    size?: 'inline' | 'page';
}
declare const EmptyState: import("svelte").Component<Props, {}, "">;
type EmptyState = ReturnType<typeof EmptyState>;
export default EmptyState;
