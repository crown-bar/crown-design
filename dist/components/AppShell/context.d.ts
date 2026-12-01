export interface AppShellContext {
    /** Close the mobile navigation sheet (no-op on desktop). */
    closeNav: () => void;
}
export declare function setAppShellContext(ctx: AppShellContext): void;
export declare function getAppShellContext(): AppShellContext | undefined;
