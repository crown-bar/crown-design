import type { HTMLInputAttributes } from 'svelte/elements';
/** Why the typed text was not accepted. The bound `value` is left unchanged. */
export type NumberInputIssue = 'unreadable' | 'below-min' | 'above-max';
type Size = 'sm' | 'md' | 'lg';
interface Props extends Omit<HTMLInputAttributes, 'size' | 'value' | 'type' | 'min' | 'max' | 'step'> {
    /** Bound value. `null` when the field is empty. */
    value?: number | null;
    onValueChange?: (value: number | null) => void;
    /** Shows a currency code before the amount and defaults to 2 decimals. */
    currency?: string;
    /** Unit after the number, e.g. `h`, `%`, `Pers.` */
    unit?: string;
    /** Fixed decimal places. Defaults to 2 with `currency`, otherwise as typed (max 4). */
    decimals?: number;
    min?: number;
    max?: number;
    /** Arrow-key increment (Shift × 10). */
    step?: number;
    /** Number formatting locale. */
    locale?: string;
    size?: Size;
    invalid?: boolean;
    radius?: string;
    /** Bound: set while the typed text can't be accepted (unreadable or out of range). */
    issue?: NumberInputIssue | null;
    /** Show the built-in message for `issue` under the field. Turn off to render your own via FormField. */
    showIssue?: boolean;
    /** Message for each issue. */
    issueText?: (issue: NumberInputIssue, bounds: {
        min?: string;
        max?: string;
    }) => string;
    'aria-describedby'?: string;
}
declare const NumberInput: import("svelte").Component<Props, {}, "value" | "issue">;
type NumberInput = ReturnType<typeof NumberInput>;
export default NumberInput;
