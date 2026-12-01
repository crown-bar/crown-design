import type { HTMLAttributes } from 'svelte/elements';
type Tag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';
interface Props extends HTMLAttributes<HTMLElement> {
    /** The text to reveal. Changing it replays the animation. */
    text: string;
    /** Element to render. Defaults to `h1`. */
    as?: Tag;
    /** Delay before the first character starts, e.g. `'100ms'`. */
    delay?: string;
    /** Upward travel per character. Defaults to `--motion-shift-lg` (16px). */
    shift?: string;
    /** Opacity fade length per character. Defaults to half of `--duration-slow` (160ms). */
    fadeDuration?: string;
    /** Upward move length per character. Defaults to `--duration-slow` (320ms). */
    moveDuration?: string;
    /** Set to false to render the text statically. */
    animate?: boolean;
}
declare const TextReveal: import("svelte").Component<Props, {
    replay: () => void;
}, "">;
type TextReveal = ReturnType<typeof TextReveal>;
export default TextReveal;
