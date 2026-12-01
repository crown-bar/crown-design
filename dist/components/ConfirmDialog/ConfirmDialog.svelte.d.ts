import type { Snippet } from 'svelte';
type Tone = 'primary' | 'danger';
interface Props {
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** The question, phrased as the action: «Lohnlauf November als bezahlt markieren?» */
    title: string;
    /** What happens and whether it can be undone. */
    description?: string;
    /** `danger` for destructive or irreversible actions. */
    tone?: Tone;
    /** Name the action («Löschen», «Als bezahlt markieren»), not «OK». */
    confirmLabel?: string;
    cancelLabel?: string;
    /** Shown when `onConfirm` throws or rejects; the dialog stays open to retry. */
    errorLabel?: string;
    /**
     * Runs on confirm. Return a promise to keep the dialog open with a busy
     * button until it settles: resolves → closes, rejects → shows the error.
     */
    onConfirm: () => void | Promise<unknown>;
    /** Extra content between description and actions, e.g. what will be affected. */
    children?: Snippet;
    width?: number | string;
}
declare const ConfirmDialog: import("svelte").Component<Props, {}, "open">;
type ConfirmDialog = ReturnType<typeof ConfirmDialog>;
export default ConfirmDialog;
