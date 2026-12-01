import { DateRangePicker as DateRangePickerPrimitive } from 'bits-ui';
import type { ComponentProps } from 'svelte';
type Size = 'sm' | 'md' | 'lg';
interface Props extends Omit<ComponentProps<typeof DateRangePickerPrimitive.Root>, 'children'> {
    size?: Size;
    class?: string;
    /** Accessible name of the calendar button. */
    triggerLabel?: string;
    /** Id of the start input (FormField's label points here). */
    id?: string;
    /** Danger border + aria-invalid. Pair with FormField's error text. */
    invalid?: boolean;
    'aria-describedby'?: string;
    'aria-labelledby'?: string;
    'aria-required'?: boolean;
    /** Names of the two halves, read after the field label. */
    startLabel?: string;
    endLabel?: string;
}
declare const DateRangePicker: import("svelte").Component<Props, {}, "placeholder" | "value" | "open">;
type DateRangePicker = ReturnType<typeof DateRangePicker>;
export default DateRangePicker;
