import { CalendarDateTime } from '@internationalized/date';
import type { CalendarDate } from '@internationalized/date';
type Size = 'sm' | 'md' | 'lg';
interface Props {
    value?: CalendarDateTime;
    onValueChange?: (value: CalendarDateTime | undefined) => void;
    minValue?: CalendarDate;
    maxValue?: CalendarDate;
    disabled?: boolean;
    size?: Size;
    class?: string;
    /** Id of the date input (FormField's label points here). */
    id?: string;
    /** Danger border + aria-invalid. Pair with FormField's error text. */
    invalid?: boolean;
    'aria-describedby'?: string;
    'aria-labelledby'?: string;
    'aria-required'?: boolean;
    /** Names of the two parts, read after the field label. */
    dateLabel?: string;
    timeLabel?: string;
}
declare const DateTimePicker: import("svelte").Component<Props, {}, "value">;
type DateTimePicker = ReturnType<typeof DateTimePicker>;
export default DateTimePicker;
