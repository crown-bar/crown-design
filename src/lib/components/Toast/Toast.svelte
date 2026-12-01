<script lang="ts">
	import { labels } from '../../labels.js';
	import type { HTMLAttributes } from 'svelte/elements';
	import type { Snippet } from 'svelte';

	type Tone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

	interface Props extends HTMLAttributes<HTMLDivElement> {
		tone?: Tone;
		title?: string;
		description?: string;
		/** Leading icon. */
		icon?: Snippet;
		/** Inline action button, e.g. «Rückgängig». */
		action?: { label: string; onClick: () => void };
		/** When provided, renders a dismiss control. */
		onclose?: () => void;
		/** Accessible name of the close button. */
		closeLabel?: string;
	}

	let {
		tone = 'neutral',
		title,
		description,
		icon,
		action,
		onclose,
		closeLabel = labels.close,
		class: className = '',
		...rest
	}: Props = $props();
</script>

<div
	role={tone === 'danger' ? 'alert' : 'status'}
	class="toast toast--{tone}{icon ? '' : ' toast--bar'}{className ? ' ' + className : ''}"
	{...rest}
>
	{#if icon}
		<span class="toast-icon">{@render icon()}</span>
	{/if}
	<div class="toast-body">
		{#if title}
			<div class="toast-title">{title}</div>
		{/if}
		{#if description}
			<div class="toast-description">{description}</div>
		{/if}
	</div>
	{#if action}
		<button type="button" class="toast-action" onclick={action.onClick}>{action.label}</button>
	{/if}
	{#if onclose}
		<button type="button" class="toast-close" aria-label={closeLabel} onclick={onclose}>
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
		</button>
	{/if}
</div>

<style>
	.toast {
		position: relative;
		display: flex;
		align-items: flex-start;
		gap: var(--space-3);
		width: 360px;
		max-width: 100%;
		padding: 13px 14px 13px 18px;

		background: var(--surface-card);
		border: var(--border-hairline) solid var(--border-subtle);
		border-radius: var(--radius-md);
		box-shadow: var(--shadow-lg);
	}

	.toast--bar::before {
		content: '';
		position: absolute;
		top: 10px;
		bottom: 10px;
		left: var(--space-2);
		width: 3px;
		background: var(--_toast-accent);
		border-radius: var(--radius-pill);
	}

	.toast--neutral {
		--_toast-accent: var(--text-secondary);
	}
	.toast--success {
		--_toast-accent: var(--status-success-fg);
	}
	.toast--warning {
		--_toast-accent: var(--status-warning-fg);
	}
	.toast--danger {
		--_toast-accent: var(--status-danger-fg);
	}
	.toast--info {
		--_toast-accent: var(--status-info-fg);
	}

	.toast-icon {
		display: inline-flex;
		flex: none;
		width: 18px;
		height: 18px;
		margin-top: 1px;
		color: var(--_toast-accent);
	}

	.toast-icon :global(svg) {
		width: 100%;
		height: 100%;
		display: block;
	}

	.toast-body {
		flex: 1;
		min-width: 0;
		overflow-wrap: anywhere;
	}

	/* Text button: the toast is already a floating surface, a filled button
	   would outshout its message. Underline marks it as the action. */
	.toast-action {
		position: relative;
		flex: none;
		align-self: center;
		padding: 2px 4px;

		background: transparent;
		border: none;
		border-radius: var(--radius-xs);
		color: var(--text-primary);
		font-family: var(--font-sans);
		font-size: var(--size-sm);
		font-weight: var(--weight-semibold);
		text-decoration: underline;
		text-decoration-color: var(--border-strong);
		text-underline-offset: 3px;
		cursor: pointer;

		transition: text-decoration-color var(--duration-fast) var(--ease-standard);

		&:focus-visible {
			outline: var(--border-thick) solid var(--focus-ring);
			outline-offset: 2px;
		}
	}

	@media (hover: hover) {
		.toast-action:hover {
			text-decoration-color: currentColor;
		}

		.toast-close:hover {
			color: var(--text-primary);
		}
	}

	.toast-title {
		font-family: var(--font-sans);
		font-size: var(--size-sm);
		font-weight: var(--weight-semibold);
		color: var(--text-primary);
	}

	.toast-description {
		margin-top: 2px;
		font-family: var(--font-sans);
		font-size: var(--size-xs);
		line-height: 1.45;
		color: var(--text-secondary);
	}

	.toast-close {
		display: inline-flex;
		flex: none;
		padding: 2px;

		background: transparent;
		border: none;
		color: var(--text-secondary);
		cursor: pointer;

		transition: color var(--duration-fast) var(--ease-standard);

		&:focus-visible {
			outline: var(--border-thick) solid var(--focus-ring);
			outline-offset: 2px;
		}
	}

	/* Touch: grow the hit area to 44×44 without changing the drawn size. */
	@media (pointer: coarse) {
		.toast-action::after {
			content: '';
			position: absolute;
			left: 50%;
			top: 50%;
			width: max(100%, var(--touch-target));
			height: var(--touch-target);
			translate: -50% -50%;
		}

		.toast-close {
			position: relative;
		}

		.toast-close::after {
			content: '';
			position: absolute;
			left: 50%;
			top: 50%;
			width: var(--touch-target);
			height: var(--touch-target);
			translate: -50% -50%;
		}
	}
</style>
