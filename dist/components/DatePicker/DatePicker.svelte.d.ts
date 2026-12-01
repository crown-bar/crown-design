import { DatePicker as DatePickerPrimitive } from 'bits-ui';
import type { ComponentProps } from 'svelte';
type Size = 'sm' | 'md' | 'lg';
interface Props extends Omit<ComponentProps<typeof DatePickerPrimitive.Root>, 'children'> {
    size?: Size;
    class?: string;
    /** Accessible name of the calendar button. */
    triggerLabel?: string;
    /** Id of the date input (FormField's label points here). */
    id?: string;
    /** Danger border + aria-invalid. Pair with FormField's error text. */
    invalid?: boolean;
    'aria-describedby'?: string;
    'aria-labelledby'?: string;
    'aria-required'?: boolean;
}
declare const DatePicker: import("svelte").Component<Props, {}, "placeholder" | "value" | "open">;
type DatePicker = ReturnType<typeof DatePicker>;
export default DatePicker;
