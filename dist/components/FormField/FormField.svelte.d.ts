/** Attributes FormField hands to its control. Spread them onto it. */
export interface FormFieldControlProps {
    id: string;
    'aria-describedby': string | undefined;
    /** Points at the visible label — names composite controls (date pickers, groups) that a `for` can't reach. */
    'aria-labelledby': string;
    'aria-required': true | undefined;
    invalid: boolean;
}
import type { HTMLAttributes } from 'svelte/elements';
import type { Snippet } from 'svelte';
interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** Visible label. Always give one; a placeholder is not a label. */
    label: string;
    /** Help text under the control: format, unit, why it's asked. */
    description?: string;
    /** Error message. Its presence marks the control invalid. Name the problem and the fix: «Betrag fehlt — in CHF, z. B. 1250.50». */
    error?: string;
    required?: boolean;
    disabled?: boolean;
    /** Put the label beside a Checkbox/Switch/Radio instead of above the control. */
    inline?: boolean;
    /** Several controls answering one question (a RadioGroup, a set of Checkboxes): renders a fieldset whose legend is the label. */
    group?: boolean;
    /** Control id. Generated when omitted. */
    id?: string;
    /** Render the control: spread the given props onto it, e.g. `<Input {...field} />`. */
    children: Snippet<[FormFieldControlProps]>;
}
declare const FormField: import("svelte").Component<Props, {}, "">;
type FormField = ReturnType<typeof FormField>;
export default FormField;
