import type { Snippet } from 'svelte';

export type ToastTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

export interface ToastAction {
	/** Short verb, e.g. «Rückgängig» (`labels.undo`). */
	label: string;
	/** Runs on click; the toast closes afterwards. */
	onClick: () => void;
}

export interface ToastOptions {
	/** Reuse an id to update an existing toast in place instead of stacking a new one. */
	id?: string;
	title?: string;
	description?: string;
	tone?: ToastTone;
	/** Leading icon (renders the Toast without the accent bar). */
	icon?: Snippet;
	/**
	 * One inline action, typically undo. Offer the same action elsewhere too:
	 * a toast is easy to miss and hard to reach by keyboard.
	 */
	action?: ToastAction;
	/** Auto-dismiss delay in ms. `Infinity` (or 0) keeps the toast until dismissed. Default 5000, or 10000 with an `action` (time to read and react). */
	duration?: number;
	/** Render the dismiss control. Default true. */
	dismissible?: boolean;
}

export interface ToastItem extends ToastOptions {
	id: string;
	tone: ToastTone;
	duration: number;
	dismissible: boolean;
}

const DEFAULT_DURATION = 5000;
const ACTION_DURATION = 10000;

interface Timer {
	remaining: number;
	startedAt: number;
	handle?: ReturnType<typeof setTimeout>;
}

/**
 * Module-level toast queue. One `<Toaster />` renders it. Timers pause while
 * the Toaster is hovered, focused, or the tab is hidden, and resume with the
 * time that was left. Client-only: call `toast()` from event handlers/effects.
 */
class ToastQueue {
	items = $state.raw<ToastItem[]>([]);
	#timers = new Map<string, Timer>();
	#paused = false;
	#counter = 0;

	add(input: ToastOptions | string): string {
		const opts = typeof input === 'string' ? { title: input } : input;
		const id = opts.id ?? `crown-toast-${++this.#counter}`;
		const duration = opts.duration || Infinity;
		const item: ToastItem = {
			...opts,
			id,
			tone: opts.tone ?? 'neutral',
			duration:
				opts.duration === undefined ? (opts.action ? ACTION_DURATION : DEFAULT_DURATION) : duration,
			dismissible: opts.dismissible ?? true
		};

		const exists = this.items.some((t) => t.id === id);
		this.items = exists
			? this.items.map((t) => (t.id === id ? item : t))
			: [...this.items, item];

		this.#clear(id);
		if (Number.isFinite(item.duration)) {
			const timer: Timer = { remaining: item.duration, startedAt: Date.now() };
			this.#timers.set(id, timer);
			if (!this.#paused) this.#schedule(id, timer);
		}
		return id;
	}

	dismiss(id?: string) {
		if (id === undefined) {
			for (const key of this.#timers.keys()) this.#clear(key);
			this.items = [];
			return;
		}
		this.#clear(id);
		this.items = this.items.filter((t) => t.id !== id);
	}

	pause() {
		if (this.#paused) return;
		this.#paused = true;
		const now = Date.now();
		for (const timer of this.#timers.values()) {
			clearTimeout(timer.handle);
			timer.handle = undefined;
			timer.remaining = Math.max(0, timer.remaining - (now - timer.startedAt));
		}
	}

	resume() {
		if (!this.#paused) return;
		this.#paused = false;
		for (const [id, timer] of this.#timers) this.#schedule(id, timer);
	}

	#schedule(id: string, timer: Timer) {
		timer.startedAt = Date.now();
		timer.handle = setTimeout(() => this.dismiss(id), timer.remaining);
	}

	#clear(id: string) {
		const timer = this.#timers.get(id);
		if (timer) clearTimeout(timer.handle);
		this.#timers.delete(id);
	}
}

export const toaster = new ToastQueue();

type ToastFn = ((options: ToastOptions | string) => string) & {
	/** Dismiss one toast by id, or all toasts when called without an id. */
	dismiss: (id?: string) => void;
};

/** Show a toast. Returns its id. Requires a mounted `<Toaster />`. */
export const toast: ToastFn = Object.assign((options: ToastOptions | string) => toaster.add(options), {
	dismiss: (id?: string) => toaster.dismiss(id)
});
