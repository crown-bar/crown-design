<script lang="ts">
	import type { HTMLTextareaAttributes } from 'svelte/elements';

	interface Props extends HTMLTextareaAttributes {
		invalid?: boolean;
		/** Override border radius. */
		radius?: string;
	}

	let {
		invalid = false,
		radius,
		value = $bindable(''),
		class: className = '',
		rows = 4,
		...rest
	}: Props = $props();
</script>

<textarea
	class="textarea{invalid ? ' textarea--invalid' : ''}{className ? ' ' + className : ''}"
	style:--input-radius={radius}
	aria-invalid={invalid || undefined}
	{rows}
	bind:value
	{...rest}
></textarea>

<style>
	.textarea {
		display: block;
		width: 100%;
		resize: vertical;

		background: var(--surface-card);
		border: var(--border-hairline) solid var(--border-control);
		border-radius: var(--input-radius, var(--radius-sm));

		padding: var(--space-2) var(--space-3);

		font-family: var(--font-sans);
		font-size: var(--size-sm);
		line-height: var(--leading-normal);
		color: var(--text-primary);

		transition: border-color var(--duration-fast) var(--ease-standard);

		&::placeholder {
			color: var(--text-tertiary);
		}

		&:hover:not(:disabled) {
			border-color: var(--border-control-hover);
		}

		&:focus-visible {
			border-color: var(--border-control-hover);
			outline: var(--border-thick) solid var(--focus-ring);
			outline-offset: 1px;
		}

		&:disabled {
			background: var(--surface-sunken);
			border-color: var(--border-subtle);
			color: var(--text-disabled);
			cursor: not-allowed;
		}

		&:disabled::placeholder {
			color: var(--text-disabled);
		}
	}

	.textarea--invalid {
		border-color: var(--status-danger-fg);
	}

	.textarea--invalid:focus-visible {
		border-color: var(--status-danger-fg);
		outline-color: var(--status-danger-fg);
	}

	/* iOS Safari zooms the page when focusing text entry under 16px */
	@media (pointer: coarse) {
		.textarea {
			font-size: var(--size-md);
		}
	}
</style>
