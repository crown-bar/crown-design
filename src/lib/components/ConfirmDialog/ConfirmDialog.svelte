<script lang="ts">
	import { AlertDialog as AlertDialogPrimitive } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import DialogContent from '../Dialog/DialogContent.svelte';
	import Button from '../Button/Button.svelte';
	import { labels } from '../../labels.js';

	type Tone = 'primary' | 'danger';

	interface Props {
		open?: boolean;
		onOpenChange?: (open: boolean) => void;
		/** The question, phrased as the action: «Lohnlauf November als bezahlt markieren?» */
		title: string;
		/** What happens and whether it can be undone. */
		description?: string;
		/** `danger` for destructive or irreversible actions. */
		tone?: Tone;
		/** Name the action («Löschen», «Als bezahlt markieren»), not «OK». */
		confirmLabel?: string;
		cancelLabel?: string;
		/** Shown when `onConfirm` throws or rejects; the dialog stays open to retry. */
		errorLabel?: string;
		/**
		 * Runs on confirm. Return a promise to keep the dialog open with a busy
		 * button until it settles: resolves → closes, rejects → shows the error.
		 */
		onConfirm: () => void | Promise<unknown>;
		/** Extra content between description and actions, e.g. what will be affected. */
		children?: Snippet;
		width?: number | string;
	}

	/** Open it with `bind:open` from the button that starts the action. */
	let {
		open = $bindable(false),
		onOpenChange,
		title,
		description,
		tone = 'primary',
		confirmLabel = labels.confirm,
		cancelLabel = labels.cancel,
		errorLabel = labels.confirmFailed,
		onConfirm,
		children,
		width = 420
	}: Props = $props();

	const uid = $props.id();
	const cancelId = `confirm-${uid}-cancel`;

	let pending = $state(false);
	let failed = $state(false);

	function setOpen(next: boolean) {
		// A running confirm can't be dismissed mid-flight (Escape, Cancel).
		if (!next && pending) return;
		open = next;
		if (!next) failed = false;
		onOpenChange?.(next);
	}

	async function confirm() {
		if (pending) return; // double-click guard
		failed = false;
		try {
			const result = onConfirm();
			if (result instanceof Promise) {
				pending = true;
				await result;
			}
			pending = false;
			setOpen(false);
		} catch {
			pending = false;
			failed = true;
		}
	}

	// The safe choice gets focus first: Enter on open must never confirm.
	function focusCancel(event: Event) {
		event.preventDefault();
		document.getElementById(cancelId)?.focus();
	}
</script>

<AlertDialogPrimitive.Root open={open} onOpenChange={setOpen}>
	<DialogContent
		alert
		{title}
		{description}
		{width}
		onOpenAutoFocus={focusCancel}
		escapeKeydownBehavior={pending ? 'ignore' : 'close'}
	>
		{#if children}{@render children()}{/if}
		{#if failed}
			<p class="confirm-dialog-error" role="alert">{errorLabel}</p>
		{/if}
		{#snippet footer()}
			<Button id={cancelId} variant="secondary" disabled={pending} onclick={() => setOpen(false)}>
				{cancelLabel}
			</Button>
			<Button variant={tone} loading={pending} onclick={confirm}>{confirmLabel}</Button>
		{/snippet}
	</DialogContent>
</AlertDialogPrimitive.Root>

<style>
	.confirm-dialog-error {
		margin: 0;
		font-size: var(--size-sm);
		color: var(--status-danger-fg);
	}
</style>
