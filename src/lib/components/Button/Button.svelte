<script lang="ts">
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import type { Snippet } from 'svelte';
	import Spinner from '../Spinner/Spinner.svelte';

	type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
	type Size = 'sm' | 'md' | 'lg';

	interface Props extends HTMLButtonAttributes {
		variant?: Variant;
		size?: Size;
		fullWidth?: boolean;
		iconLeft?: Snippet;
		iconRight?: Snippet;
		/** Override the accent color. On primary/danger: changes fill. On ghost: changes text. */
		color?: string;
		/** Override border radius. */
		radius?: string;
		/** Render as a link with button styling. */
		href?: string;
		target?: string;
		rel?: string;
		/** Show a spinner and block clicks while keeping the button's width. */
		loading?: boolean;
	}

	let {
		variant = 'primary',
		size = 'md',
		fullWidth = false,
		iconLeft,
		iconRight,
		color,
		radius,
		href,
		target,
		rel,
		loading = false,
		disabled,
		onclick,
		class: className = '',
		children,
		...rest
	}: Props = $props();

	// Loading stays focusable (no native `disabled`), so keyboard focus isn't
	// dropped to <body> mid-save; the click is swallowed here instead.
	function handleClick(e: MouseEvent & { currentTarget: EventTarget & HTMLButtonElement }) {
		if (loading || (href && disabled)) {
			e.preventDefault();
			e.stopImmediatePropagation();
			return;
		}
		onclick?.(e);
	}
</script>

<svelte:element
	this={href ? 'a' : 'button'}
	class="btn btn--{variant} btn--{size}{fullWidth ? ' btn--full' : ''}{className
		? ' ' + className
		: ''}"
	style:--btn-accent={color}
	style:--_btn-hover={color ? `color-mix(in srgb, ${color} 82%, var(--crown-black))` : undefined}
	style:--btn-radius={radius}
	href={href && !disabled ? href : undefined}
	{target}
	{rel}
	role={href && disabled ? 'link' : undefined}
	aria-disabled={loading || (href && disabled) ? true : undefined}
	disabled={href ? undefined : disabled}
	onclick={handleClick}
	aria-busy={loading ? true : undefined}
	data-loading={loading ? true : undefined}
	data-disabled={disabled ? true : undefined}
	{...rest}
>
	<span class="btn-inner">
		{#if iconLeft}
			<span class="btn-icon">{@render iconLeft()}</span>
		{/if}
		{@render children?.()}
		{#if iconRight}
			<span class="btn-icon">{@render iconRight()}</span>
		{/if}
	</span>
	{#if loading}
		<span class="btn-spinner"><Spinner size={16} /></span>
	{/if}
</svelte:element>

<style>
	.btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: var(--_gap);

		font-family: var(--font-sans);
		font-weight: var(--weight-medium);
		font-size: var(--_font-size);
		line-height: 1;
		letter-spacing: 0.01em;
		white-space: nowrap;

		border-radius: var(--btn-radius, var(--radius-sm));
		cursor: pointer;
		user-select: none;

		/* Exit: slow & smooth */
		transition:
			background-position var(--duration-slow) var(--ease-out),
			border-color var(--duration-fast) var(--ease-standard),
			box-shadow var(--duration-normal) var(--ease-out),
			transform var(--duration-normal) var(--ease-out);

		@media (hover: hover) {
			&:hover:not(:disabled) {
				/* Enter: fast & snappy */
				transition:
					background-position var(--duration-normal) var(--ease-emphasis),
					border-color var(--duration-fast) var(--ease-standard),
					box-shadow var(--duration-fast) var(--ease-emphasis),
					transform var(--duration-fast) var(--ease-out);
			}
		}

		/* Press: instant scale-down so the click registers under the finger;
		   the hover/rest transitions above ease it back out on release. */
		&:active:not(:disabled) {
			transform: scale(var(--motion-press));
			transition-duration: var(--duration-instant);
		}

		&:focus-visible {
			outline: var(--border-thick) solid var(--focus-ring);
			outline-offset: 2px;
		}

		&:disabled:not([data-loading]),
		&[data-disabled] {
			opacity: var(--opacity-disabled);
			cursor: not-allowed;
			pointer-events: none;
		}

		/* Loading keeps full opacity — it is busy, not unavailable. */
		&[data-loading] {
			cursor: progress;
			pointer-events: none;
		}
	}

	a.btn {
		text-decoration: none;
	}

	/* display: contents keeps the icon/label gap on the button itself;
	   visibility still inherits, so loading hides the label but keeps its width. */
	.btn-inner {
		display: contents;
	}

	.btn[data-loading] .btn-inner {
		visibility: hidden;
	}

	.btn {
		position: relative;
	}

	.btn-spinner {
		position: absolute;
		inset: 0;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	/* On filled buttons the spinner's grey track would read as a smudge. */
	.btn-spinner :global(.spinner-ring) {
		border-color: color-mix(in srgb, currentColor 25%, transparent);
		border-top-color: currentColor;
	}

	/* Sizes */
	.btn--sm {
		--_gap: 6px;
		--_font-size: var(--size-sm);
		height: var(--control-height-sm);
		padding: 0 var(--space-3);
	}

	.btn--md {
		--_gap: 8px;
		--_font-size: var(--size-sm);
		height: var(--control-height-md);
		padding: 0 18px;
	}

	.btn--lg {
		--_gap: 8px;
		--_font-size: var(--size-md);
		height: var(--control-height-lg);
		padding: 0 var(--space-6);
	}

	/* Hover only where a real pointer can hover: on touch, a tapped button
	   would otherwise keep its hover fill until the next tap elsewhere.
	   Declared before the variants so their :active rules still win. */
	@media (hover: hover) {
		.btn--primary:hover:not(:disabled) {
			background-position: left;
			border-color: var(--_btn-hover, var(--action-primary-hover));
			box-shadow: var(--shadow-sm);
		}

		.btn--secondary:hover:not(:disabled) {
			background-position: left;
			border-color: var(--border-strong);
		}

		.btn--ghost:hover:not(:disabled) {
			border-color: var(--border-default);
		}

		.btn--danger:hover:not(:disabled) {
			background-position: left;
			border-color: color-mix(in srgb, var(--btn-accent, var(--status-danger-fg)) 82%, var(--crown-black));
		}
	}

	/* Variants — gradient slide technique:
	   left half = hover color, right half = rest color.
	   background-size: 200% so only one half is visible at a time.
	   Animating background-position slides the hover color in from the left. */

	.btn--primary {
		background-image: linear-gradient(
			to right,
			var(--_btn-hover, var(--action-primary-hover)) 33%,
	var(--btn-accent, var(--action-primary)) 67%
		);
		background-size: 300%;
		background-position: right;
		color: var(--text-on-accent);
		border: var(--border-hairline) solid var(--btn-accent, var(--action-primary));


		&:active:not(:disabled) {
			background: var(--action-primary-active);
			border-color: var(--action-primary-active);
			box-shadow: none;
		}
	}

	.btn--secondary {
		background-image: linear-gradient(
			to right,
			var(--surface-active) 33%,
	var(--surface-card) 67%
		);
		background-size: 300%;
		background-position: right;
		color: var(--text-primary);
		border: var(--border-hairline) solid var(--border-default);


		&:active:not(:disabled) {
			background: var(--surface-active);
		}
	}

	.btn--ghost {
		background: transparent;
		color: var(--btn-accent, var(--text-primary));
		border: var(--border-hairline) solid transparent;


		&:active:not(:disabled) {
			background: var(--surface-active);
			border-color: var(--border-default);
		}
	}

	.btn--danger {
		background-image: linear-gradient(
			to right,
			color-mix(in srgb, var(--btn-accent, var(--status-danger-fg)) 82%, var(--crown-black)) 33%,
	var(--btn-accent, var(--status-danger-fg)) 67%
		);
		background-size: 300%;
		background-position: right;
		color: var(--text-on-accent);
		border: var(--border-hairline) solid var(--btn-accent, var(--status-danger-fg));


		&:active:not(:disabled) {
			background: color-mix(in srgb, var(--btn-accent, var(--status-danger-fg)) 65%, var(--crown-black));
		}
	}

	.btn-icon {
		display: inline-flex;
		width: 1em;
		height: 1em;
	}

	.btn--full {
		width: 100%;
	}

	/* sm is 32px tall: on touch, extend the hit area to --touch-target
	   without changing the drawn size. */
	@media (pointer: coarse) {
		.btn--sm::after {
			content: '';
			position: absolute;
			left: 0;
			right: 0;
			top: 50%;
			height: var(--touch-target);
			translate: 0 -50%;
		}
	}
</style>
