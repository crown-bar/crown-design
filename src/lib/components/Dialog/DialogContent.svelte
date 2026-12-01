<script lang="ts">
	import { Dialog as DialogPrimitive, AlertDialog as AlertDialogPrimitive } from 'bits-ui';
	import type { ComponentProps, Snippet } from 'svelte';
	import { labels } from '../../labels.js';

	interface Props extends ComponentProps<typeof DialogPrimitive.Content> {
		eyebrow?: string;
		title?: string;
		/** Supporting sentence under the title; becomes the dialog's accessible description. */
		description?: string;
		/** Footer actions — typically Buttons. Stays visible while the body scrolls. */
		footer?: Snippet;
		/** Dialog width in px (or any CSS width value). */
		width?: number | string;
		/** Renders a dismiss icon in the corner (same as Sheet). Off for dialogs that must be answered. */
		showClose?: boolean;
		/** Accessible name of the close button. */
		closeLabel?: string;
		/**
		 * Internal: render with Bits' AlertDialog parts (role="alertdialog", outside
		 * click doesn't dismiss). Must sit inside an AlertDialog root — use ConfirmDialog.
		 */
		alert?: boolean;
	}

	let {
		eyebrow,
		title,
		description,
		footer,
		width = 480,
		showClose = true,
		closeLabel = labels.close,
		alert = false,
		class: className = '',
		children,
		...rest
	}: Props = $props();

	const widthValue = $derived(typeof width === 'number' ? `${width}px` : width);
	const Primitive = $derived(alert ? AlertDialogPrimitive : DialogPrimitive);
	const hasClose = $derived(showClose && !alert);
</script>

<Primitive.Portal>
	<Primitive.Overlay class="dialog-overlay" />
	<Primitive.Content
		class="dialog-content{className ? ' ' + className : ''}"
		style="--dialog-width: {widthValue};"
		data-has-close={hasClose ? true : undefined}
		{...rest}
	>
		{#if hasClose}
			<DialogPrimitive.Close class="dialog-close" aria-label={closeLabel}>
				<svg
					width="16"
					height="16"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12" /></svg
				>
			</DialogPrimitive.Close>
		{/if}
		{#if eyebrow || title || description}
			<div class="dialog-header">
				{#if eyebrow}
					<p class="crown-eyebrow">{eyebrow}</p>
				{/if}
				{#if title}
					<Primitive.Title class="dialog-title">{title}</Primitive.Title>
				{/if}
				{#if description}
					<Primitive.Description class="dialog-description">{description}</Primitive.Description>
				{/if}
			</div>
		{/if}
		{#if children}
			<div class="dialog-body">{@render children()}</div>
		{/if}
		{#if footer}
			<div class="dialog-footer">{@render footer()}</div>
		{/if}
	</Primitive.Content>
</Primitive.Portal>

<style>
	:global(.dialog-overlay) {
		position: fixed;
		inset: 0;
		z-index: var(--z-modal);

		background: color-mix(in srgb, var(--neutral-950) 45%, transparent);
		backdrop-filter: blur(2px);

		opacity: 1;
		transition: opacity var(--duration-normal) var(--ease-out);
	}

	:global(.dialog-overlay[data-starting-style]),
	:global(.dialog-overlay[data-ending-style]) {
		opacity: 0;
	}

	:global(.dialog-overlay[data-ending-style]) {
		transition-duration: var(--duration-fast);
		transition-timing-function: var(--ease-in);
	}

	:global(.dialog-content) {
		position: fixed;
		top: 50%;
		left: 50%;
		translate: -50% -50%;
		z-index: var(--z-modal);

		/* Header and footer stay put; only the body scrolls, so the actions
		   are always reachable on a short phone screen. dvh tracks the
		   visible viewport when mobile browser bars show and hide. */
		display: flex;
		flex-direction: column;
		box-sizing: border-box;
		width: var(--dialog-width, 480px);
		max-width: calc(100vw - 48px);
		max-height: calc(100dvh - 48px);

		background: var(--surface-card);
		border: var(--border-hairline) solid var(--border-subtle);
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow-xl);

		opacity: 1;
		scale: 1;
		transition:
			opacity var(--duration-normal) var(--ease-out),
			scale var(--duration-normal) var(--ease-out);

		&:focus-visible {
			outline: none;
		}
	}

	:global(.dialog-content[data-starting-style]),
	:global(.dialog-content[data-ending-style]) {
		opacity: 0;
		scale: var(--motion-scale-in);
	}

	:global(.dialog-content[data-ending-style]) {
		transition-duration: var(--duration-fast);
		transition-timing-function: var(--ease-in);
	}

	.dialog-header {
		flex: none;
		padding: 22px var(--space-6) 0;
		/* German compounds and long names break instead of overflowing. */
		overflow-wrap: anywhere;
	}

	/* Keep a long title clear of the close icon. */
	:global(.dialog-content[data-has-close]) .dialog-header {
		padding-right: var(--space-12);
	}

	:global(.dialog-description) {
		margin: var(--space-2) 0 0;
		font-family: var(--font-sans);
		font-size: var(--size-sm);
		line-height: var(--leading-normal);
		color: var(--text-secondary);
	}

	:global(.dialog-close) {
		position: absolute;
		top: var(--space-4);
		right: var(--space-4);
		display: inline-flex;
		padding: 4px;

		background: transparent;
		border: none;
		border-radius: var(--radius-sm);
		color: var(--text-secondary);
		cursor: pointer;

		transition: color var(--duration-fast) var(--ease-standard);

		&:focus-visible {
			outline: var(--border-thick) solid var(--focus-ring);
			outline-offset: 2px;
		}
	}

	@media (hover: hover) {
		:global(.dialog-close:hover) {
			color: var(--text-primary);
		}
	}

	/* Touch: 44px hit area without a bigger drawn icon. */
	@media (pointer: coarse) {
		:global(.dialog-close::after) {
			content: '';
			position: absolute;
			left: 50%;
			top: 50%;
			width: var(--touch-target);
			height: var(--touch-target);
			translate: -50% -50%;
		}
	}

	/* Headline role: 20px sits between a card title (16px) and page display
	   type, so a two-line question in ConfirmDialog stays calm. */
	:global(.dialog-title) {
		margin: 0;
		font-family: var(--font-sans);
		font-weight: var(--weight-semibold);
		font-size: var(--size-xl);
		line-height: var(--leading-snug);
		letter-spacing: var(--tracking-tight);
		color: var(--text-primary);
	}

	.crown-eyebrow + :global(.dialog-title) {
		margin-top: 6px;
	}

	.dialog-body {
		flex: 1;
		min-height: 0;
		overflow-y: auto;
		overflow-wrap: anywhere;
		padding: 14px var(--space-6) 22px;
		font-family: var(--font-sans);
		font-size: var(--size-sm);
		line-height: var(--leading-normal);
		color: var(--text-secondary);
	}

	/* No header: the body is first, so it clears the close icon itself. */
	:global(.dialog-close) + .dialog-body {
		padding-top: 22px;
		padding-right: var(--space-12);
	}

	.dialog-footer {
		flex: none;
		display: flex;
		flex-wrap: wrap;
		justify-content: flex-end;
		gap: 10px;
		padding: var(--space-4) var(--space-6);
		border-top: var(--border-hairline) solid var(--border-subtle);
	}
</style>
