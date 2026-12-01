import type { HTMLAttributes } from 'svelte/elements';
type Position = 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';
interface Props extends HTMLAttributes<HTMLElement> {
    position?: Position;
    /** Maximum toasts shown at once; older ones leave first. */
    max?: number;
    /** Accessible name of the notification region. */
    label?: string;
}
declare const Toaster: import("svelte").Component<Props, {}, "">;
type Toaster = ReturnType<typeof Toaster>;
export default Toaster;
