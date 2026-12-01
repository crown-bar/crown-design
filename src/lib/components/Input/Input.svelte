<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';
	import type { Snippet } from 'svelte';

	type Size = 'sm' | 'md' | 'lg';

	interface Props extends Omit<HTMLInputAttributes, 'size'> {
		size?: Size;
		invalid?: boolean;
		iconLeft?: Snippet;
		iconRight?: Snippet;
		/** Override border radius. */
		radius?: string;
	}

	let {
		size = 'md',
		invalid = false,
		iconLeft,
		iconRight,
		radius,
		value = $bindable(''),
		class: className = '',
		disabled,
		...rest
	}: Props = $props();
</script>

<div
	class="input input--{size}{invalid ? ' input--invalid' : ''}{className ? ' ' + className : ''}"
	style:--input-radius={radius}
	class:input--disabled={disabled}
>
	{#if iconLeft}
		<span class="input-icon">{@render iconLeft()}</span>
	{/if}
	<input class="input-field" {disabled} aria-invalid={invalid || undefined} bind:value {...rest} />
	{#if iconRight}
		<span class="input-icon">{@render iconRight()}</span>
	{/if}
</div>

<style>
	.input {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		width: 100%;

		background: var(--surface-card);
		border: var(--border-hairline) solid var(--border-control);
		border-radius: var(--input-radius, var(--radius-sm));

		padding: 0 var(--space-3);
		transition: border-color var(--duration-fast) var(--ease-standard);

		&:hover:not(.input--disabled) {
			border-color: var(--border-control-hover);
		}

		&:has(:focus-visible) {
			border-color: var(--border-control-hover);
			outline: var(--border-thick) solid var(--focus-ring);
			outline-offset: 1px;
		}
	}

	.input--sm {
		height: var(--control-height-sm);
	}

	.input--md {
		height: var(--control-height-md);
	}

	.input--lg {
		height: var(--control-height-lg);
	}

	.input-field {
		flex: 1;
		min-width: 0;
		/* Ignore the native input's intrinsic ~20ch width so the field can shrink inside grids. */
		width: 0;
		height: 100%;

		background: transparent;
		border: none;
		outline: none;
		padding: 0;

		font-family: var(--font-sans);
		font-size: var(--size-sm);
		color: var(--text-primary);

		&::placeholder {
			color: var(--text-tertiary);
		}

		&:disabled {
			cursor: not-allowed;
		}
	}

	.input-icon {
		display: inline-flex;
		flex: none;
		width: 1em;
		height: 1em;
		color: var(--text-secondary);
	}

	.input--invalid {
		border-color: var(--status-danger-fg);

		&:has(:focus-visible) {
			border-color: var(--status-danger-fg);
			outline-color: var(--status-danger-fg);
		}
	}

	.input--disabled {
		background: var(--surface-sunken);
		border-color: var(--border-subtle);
	}

	.input--disabled .input-field {
		color: var(--text-disabled);
	}

	.input--disabled .input-field::placeholder {
		color: var(--text-disabled);
	}

	/* iOS Safari zooms the page when focusing text entry under 16px */
	@media (pointer: coarse) {
		.input-field {
			font-size: var(--size-md);
		}
	}
</style>
