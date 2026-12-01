declare const TooltipProvider: import("svelte").Component<{
    delayDuration?: number;
    skipDelayDuration?: number;
    disableHoverableContent?: boolean;
    disableCloseOnTriggerClick?: boolean;
    disabled?: boolean;
    ignoreNonKeyboardFocus?: boolean;
} & {
    children?: import("svelte").Snippet | undefined;
}, {}, "">;
type TooltipProvider = ReturnType<typeof TooltipProvider>;
export default TooltipProvider;
