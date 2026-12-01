<script lang="ts">
	import { Select as SelectPrimitive } from 'bits-ui';
	import type { ComponentProps } from 'svelte';

	type Size = 'sm' | 'md' | 'lg';

	interface Props extends ComponentProps<typeof SelectPrimitive.Trigger> {
		size?: Size;
		/** Mark as invalid: danger border + aria-invalid. Pair with FormField's error text — colour alone never carries the message. */
		invalid?: boolean;
	}

	let { size = 'md', invalid = false, class: className = '', children, ...rest }: Props = $props();
</script>

<SelectPrimitive.Trigger
	class="select-trigger select-trigger--{size}{className ? ' ' + className : ''}"
	aria-invalid={invalid || undefined}
	data-invalid={invalid ? true : undefined}
	{...rest}
>
	{@render children?.()}
	<svg class="select-trigger-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
		<path
			d="M4 6L8 10L12 6"
			stroke="currentColor"
			stroke-width="1.5"
			stroke-linecap="round"
			stroke-linejoin="round"
		/>
	</svg>
</SelectPrimitive.Trigger>

<style>
	:global(.select-trigger) {
		display: inline-flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2);
		width: 100%;

		background: var(--surface-card);
		border: var(--border-hairline) solid var(--border-control);
		border-radius: var(--radius-sm);
		padding: 0 var(--space-3);
		cursor: pointer;

		font-family: var(--font-sans);
		font-size: var(--size-sm);
		color: var(--text-primary);
		text-align: left;

		transition: border-color var(--duration-fast) var(--ease-standard);

		&:hover:not([data-disabled]) {
			border-color: var(--border-control-hover);
		}

		&:focus-visible {
			border-color: var(--border-control-hover);
			outline: var(--border-thick) solid var(--focus-ring);
			outline-offset: 1px;
		}

		&[data-placeholder] {
			color: var(--text-tertiary);
		}

		&[data-disabled] {
			opacity: var(--opacity-disabled);
			cursor: not-allowed;
		}
	}

	:global(.select-trigger[data-invalid]) {
		border-color: var(--status-danger-fg);

		&:focus-visible {
			outline-color: var(--status-danger-fg);
		}
	}

	:global(.select-trigger--sm) {
		height: var(--control-height-sm);
	}

	:global(.select-trigger--md) {
		height: var(--control-height-md);
	}

	:global(.select-trigger--lg) {
		height: var(--control-height-lg);
	}

	:global([data-select-value]) {
		flex: 1;
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.select-trigger-icon {
		flex: none;
		width: 14px;
		height: 14px;
		color: var(--text-secondary);
		transition: rotate var(--duration-fast) var(--ease-standard);
	}

	:global(.select-trigger[data-state='open']) .select-trigger-icon {
		rotate: 180deg;
	}
</style>
