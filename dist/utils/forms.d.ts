/**
 * After a failed submit, move keyboard focus to the first invalid control so
 * nobody has to hunt for what went red in a long form.
 *
 * Looks for `[aria-invalid="true"]` inside `container` (defaults to the whole
 * document). Composite fields (date pickers, groups) carry aria-invalid on a
 * wrapper, so focus goes to the first focusable element inside it.
 * Returns the element that received focus, or null.
 */
export declare function focusFirstInvalid(container?: ParentNode): HTMLElement | null;
