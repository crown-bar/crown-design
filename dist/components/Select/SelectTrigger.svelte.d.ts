import { Select as SelectPrimitive } from 'bits-ui';
import type { ComponentProps } from 'svelte';
type Size = 'sm' | 'md' | 'lg';
interface Props extends ComponentProps<typeof SelectPrimitive.Trigger> {
    size?: Size;
    /** Mark as invalid: danger border + aria-invalid. Pair with FormField's error text — colour alone never carries the message. */
    invalid?: boolean;
}
declare const SelectTrigger: import("svelte").Component<Props, {}, "">;
type SelectTrigger = ReturnType<typeof SelectTrigger>;
export default SelectTrigger;
