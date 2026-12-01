import { Dialog as DialogPrimitive } from 'bits-ui';
import type { ComponentProps, Snippet } from 'svelte';
interface Props extends ComponentProps<typeof DialogPrimitive.Content> {
    eyebrow?: string;
    title?: string;
    /** Supporting sentence under the title; becomes the dialog's accessible description. */
    description?: string;
    /** Footer actions — typically Buttons. Stays visible while the body scrolls. */
    footer?: Snippet;
    /** Dialog width in px (or any CSS width value). */
    width?: number | string;
    /** Renders a dismiss icon in the corner (same as Sheet). Off for dialogs that must be answered. */
    showClose?: boolean;
    /** Accessible name of the close button. */
    closeLabel?: string;
    /**
     * Internal: render with Bits' AlertDialog parts (role="alertdialog", outside
     * click doesn't dismiss). Must sit inside an AlertDialog root — use ConfirmDialog.
     */
    alert?: boolean;
}
declare const DialogContent: import("svelte").Component<Props, {}, "">;
type DialogContent = ReturnType<typeof DialogContent>;
export default DialogContent;
