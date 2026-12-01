const DEFAULT_DURATION = 5000;
const ACTION_DURATION = 10000;
/**
 * Module-level toast queue. One `<Toaster />` renders it. Timers pause while
 * the Toaster is hovered, focused, or the tab is hidden, and resume with the
 * time that was left. Client-only: call `toast()` from event handlers/effects.
 */
class ToastQueue {
    items = $state.raw([]);
    #timers = new Map();
    #paused = false;
    #counter = 0;
    add(input) {
        const opts = typeof input === 'string' ? { title: input } : input;
        const id = opts.id ?? `crown-toast-${++this.#counter}`;
        const duration = opts.duration || Infinity;
        const item = {
            ...opts,
            id,
            tone: opts.tone ?? 'neutral',
            duration: opts.duration === undefined ? (opts.action ? ACTION_DURATION : DEFAULT_DURATION) : duration,
            dismissible: opts.dismissible ?? true
        };
        const exists = this.items.some((t) => t.id === id);
        this.items = exists
            ? this.items.map((t) => (t.id === id ? item : t))
            : [...this.items, item];
        this.#clear(id);
        if (Number.isFinite(item.duration)) {
            const timer = { remaining: item.duration, startedAt: Date.now() };
            this.#timers.set(id, timer);
            if (!this.#paused)
                this.#schedule(id, timer);
        }
        return id;
    }
    dismiss(id) {
        if (id === undefined) {
            for (const key of this.#timers.keys())
                this.#clear(key);
            this.items = [];
            return;
        }
        this.#clear(id);
        this.items = this.items.filter((t) => t.id !== id);
    }
    pause() {
        if (this.#paused)
            return;
        this.#paused = true;
        const now = Date.now();
        for (const timer of this.#timers.values()) {
            clearTimeout(timer.handle);
            timer.handle = undefined;
            timer.remaining = Math.max(0, timer.remaining - (now - timer.startedAt));
        }
    }
    resume() {
        if (!this.#paused)
            return;
        this.#paused = false;
        for (const [id, timer] of this.#timers)
            this.#schedule(id, timer);
    }
    #schedule(id, timer) {
        timer.startedAt = Date.now();
        timer.handle = setTimeout(() => this.dismiss(id), timer.remaining);
    }
    #clear(id) {
        const timer = this.#timers.get(id);
        if (timer)
            clearTimeout(timer.handle);
        this.#timers.delete(id);
    }
}
export const toaster = new ToastQueue();
/** Show a toast. Returns its id. Requires a mounted `<Toaster />`. */
export const toast = Object.assign((options) => toaster.add(options), {
    dismiss: (id) => toaster.dismiss(id)
});
