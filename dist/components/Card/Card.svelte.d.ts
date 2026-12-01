import type { HTMLAttributes } from 'svelte/elements';
import type { Snippet } from 'svelte';
type Variant = 'outline' | 'flat' | 'elevated';
interface Props extends HTMLAttributes<HTMLDivElement> {
    variant?: Variant;
    eyebrow?: string;
    title?: string;
    /** Heading level of the title, so it fits the page outline (h1 → h2 → h3…). */
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    /** Footer actions — typically Buttons. */
    footer?: Snippet;
}
declare const Card: import("svelte").Component<Props, {}, "">;
type Card = ReturnType<typeof Card>;
export default Card;
