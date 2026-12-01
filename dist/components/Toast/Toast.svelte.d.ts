import type { HTMLAttributes } from 'svelte/elements';
import type { Snippet } from 'svelte';
type Tone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';
interface Props extends HTMLAttributes<HTMLDivElement> {
    tone?: Tone;
    title?: string;
    description?: string;
    /** Leading icon. */
    icon?: Snippet;
    /** Inline action button, e.g. «Rückgängig». */
    action?: {
        label: string;
        onClick: () => void;
    };
    /** When provided, renders a dismiss control. */
    onclose?: () => void;
    /** Accessible name of the close button. */
    closeLabel?: string;
}
declare const Toast: import("svelte").Component<Props, {}, "">;
type Toast = ReturnType<typeof Toast>;
export default Toast;
