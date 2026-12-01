<script lang="ts">
	import { RadioGroup as RadioGroupPrimitive } from 'bits-ui';
	import type { ComponentProps } from 'svelte';

	interface Props extends ComponentProps<typeof RadioGroupPrimitive.Item> {
		/** Override the accent color. */
		color?: string;
		/** Mark as invalid: danger border + aria-invalid. Pair with FormField's error text — colour alone never carries the message. */
		invalid?: boolean;
	}

	let { color, invalid = false, class: className = '', ...rest }: Props = $props();
</script>

<RadioGroupPrimitive.Item
	class="radio-item{className ? ' ' + className : ''}"
	style={color ? `--radio-accent: ${color}` : undefined}
	aria-invalid={invalid || undefined}
	data-invalid={invalid ? true : undefined}
	{...rest}
/>

<style>
	:global(.radio-item[data-invalid]) {
		border-color: var(--status-danger-fg);
	}

	:global(.radio-item) {
		position: relative;
		display: inline-flex;
		flex: none;
		width: 18px;
		height: 18px;

		background: var(--surface-card);
		border: var(--border-hairline) solid var(--border-control);
		border-radius: 50%;
		cursor: pointer;

		transition: border-color var(--duration-fast) var(--ease-standard);

		&::after {
			content: '';
			position: absolute;
			inset: 0;
			margin: auto;
			width: 8px;
			height: 8px;
			border-radius: 50%;
			background: var(--radio-accent, var(--action-primary));
			scale: 0;
			/* Exit: quick shrink when another option takes the selection. */
			transition: scale var(--duration-fast) var(--ease-in);
		}

		&:hover:not(:global(:disabled)) {
			border-color: var(--border-control-hover);
		}

		&:focus-visible {
			outline: var(--border-thick) solid var(--focus-ring);
			outline-offset: 2px;
		}

		&:disabled {
			opacity: var(--opacity-disabled);
			cursor: not-allowed;
		}

		&[data-state='checked'] {
			border-color: var(--radio-accent, var(--action-primary));
		}
	}

	/* Enter: the dot springs in with a hair of overshoot to confirm the pick. */
	:global(.radio-item[data-state='checked'])::after {
		scale: 1;
		transition: scale var(--duration-normal) var(--ease-spring);
	}

	/* Touch: grow the hit area to --touch-target without changing the drawn size. */
	@media (pointer: coarse) {
		:global(.radio-item) {
			position: relative;
		}

		:global(.radio-item::before) {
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
