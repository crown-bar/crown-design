<script lang="ts">
	import { labels } from '../../labels.js';
	import type { HTMLAttributes } from 'svelte/elements';

	type Tone = 'neutral' | 'success' | 'warning' | 'danger' | 'info' | 'solid';
	type Variant = 'soft' | 'outline' | 'solid';

	interface Props extends HTMLAttributes<HTMLSpanElement> {
		tone?: Tone;
		variant?: Variant;
		dot?: boolean;
		/** Renders a remove button when provided. */
		onremove?: () => void;
		/** Accessible name of the remove button. */
		removeLabel?: string;
	}

	let {
		tone = 'neutral',
		variant = 'soft',
		dot = false,
		onremove,
		removeLabel = labels.remove,
		class: className = '',
		children,
		...rest
	}: Props = $props();

	const isSolid = $derived(variant === 'solid' || tone === 'solid');

	function handleRemove(e: MouseEvent) {
		e.stopPropagation();
		onremove?.();
	}
</script>

<span class="tag tag--{tone} tag--{variant}{isSolid ? ' tag--is-solid' : ''}{className ? ' ' + className : ''}" {...rest}>
	{#if dot}
		<span class="tag-dot"></span>
	{/if}
	{@render children?.()}
	{#if onremove}
		<button type="button" class="tag-remove" aria-label={removeLabel} onclick={handleRemove}>
			<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
				><path d="M18 6 6 18M6 6l12 12" /></svg
			>
		</button>
	{/if}
</span>

<style>
	.tag {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		height: 22px;
		padding: 0 9px;

		font-family: var(--font-sans);
		font-size: var(--size-2xs);
		font-weight: var(--weight-semibold);
		letter-spacing: 0.02em;
		line-height: 1;
		white-space: nowrap;

		border-radius: var(--radius-pill);
		border: var(--border-hairline) solid transparent;
	}

	/* Tone: neutral */
	.tag--neutral {
		color: var(--text-primary);
		background: var(--surface-hover);
	}
	.tag--neutral.tag--outline {
		color: var(--text-secondary);
		background: transparent;
		border-color: var(--text-secondary);
	}

	/* Tone: success */
	.tag--success {
		color: var(--status-success-fg);
		background: var(--status-success-bg);
	}
	.tag--success.tag--outline {
		color: var(--status-success-fg);
		background: transparent;
		border-color: var(--status-success-fg);
	}

	/* Tone: warning */
	.tag--warning {
		color: var(--status-warning-fg);
		background: var(--status-warning-bg);
	}
	.tag--warning.tag--outline {
		color: var(--status-warning-fg);
		background: transparent;
		border-color: var(--status-warning-fg);
	}

	/* Tone: danger */
	.tag--danger {
		color: var(--status-danger-fg);
		background: var(--status-danger-bg);
	}
	.tag--danger.tag--outline {
		color: var(--status-danger-fg);
		background: transparent;
		border-color: var(--status-danger-fg);
	}

	/* Tone: info */
	.tag--info {
		color: var(--status-info-fg);
		background: var(--status-info-bg);
	}
	.tag--info.tag--outline {
		color: var(--status-info-fg);
		background: transparent;
		border-color: var(--status-info-fg);
	}

	/* Tone/variant: solid (always brand black) */
	.tag--is-solid,
	.tag--solid {
		color: var(--text-on-accent);
		background: var(--action-primary);
		border-color: transparent;
	}

	/* Dot indicator */
	.tag-dot {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: currentColor;
		flex: none;
	}

	.tag-remove {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex: none;
		width: 14px;
		height: 14px;
		margin-left: 2px;
		margin-right: -2px;
		padding: 0;

		background: transparent;
		border: none;
		border-radius: 50%;
		color: currentColor;
		cursor: pointer;

		transition: background var(--duration-fast) var(--ease-standard);

		&:hover {
			background: color-mix(in srgb, currentColor 18%, transparent);
		}

		&:focus-visible {
			outline: var(--border-thick) solid var(--focus-ring);
			outline-offset: 2px;
		}
	}

	/* Touch: grow the hit area to 44×44 without changing the drawn size. */
	@media (pointer: coarse) {
		.tag-remove {
			position: relative;
		}

		.tag-remove::after {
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
