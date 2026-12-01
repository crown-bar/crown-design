import type { Snippet } from 'svelte';
import type { Month } from 'bits-ui';
import type { DateValue } from '@internationalized/date';
interface Props {
    months: Month<DateValue>[];
    children: Snippet;
}
declare const CalendarMonths: import("svelte").Component<Props, {}, "">;
type CalendarMonths = ReturnType<typeof CalendarMonths>;
export default CalendarMonths;
