/**
 * After a failed submit, move keyboard focus to the first invalid control so
 * nobody has to hunt for what went red in a long form.
 *
 * Looks for `[aria-invalid="true"]` inside `container` (defaults to the whole
 * document). Composite fields (date pickers, groups) carry aria-invalid on a
 * wrapper, so focus goes to the first focusable element inside it.
 * Returns the element that received focus, or null.
 */
export function focusFirstInvalid(container: ParentNode = document): HTMLElement | null {
	const invalid = container.querySelector<HTMLElement>('[aria-invalid="true"]');
	if (!invalid) return null;

	const selector = 'input, select, textarea, button, [tabindex]:not([tabindex="-1"])';
	const target =
		(invalid.matches(selector) ? invalid : invalid.querySelector<HTMLElement>(selector)) ?? invalid;

	target.focus({ preventScroll: true });
	const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
	target.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
	return target;
}
