<script lang="ts">
	import { Checkbox as CheckboxPrimitive } from 'bits-ui';
	import type { ComponentProps } from 'svelte';

	interface Props extends ComponentProps<typeof CheckboxPrimitive.Root> {
		/** Override the accent color. */
		color?: string;
		/** Mark as invalid: danger border + aria-invalid. Pair with FormField's error text — colour alone never carries the message. */
		invalid?: boolean;
	}

	let {
		checked = $bindable(false),
		indeterminate = $bindable(false),
		color,
		invalid = false,
		class: className = '',
		...rest
	}: Props = $props();
</script>

<CheckboxPrimitive.Root
	bind:checked
	bind:indeterminate
	class="checkbox{className ? ' ' + className : ''}"
	style={color ? `--checkbox-accent: ${color}` : undefined}
	aria-invalid={invalid || undefined}
	data-invalid={invalid ? true : undefined}
	{...rest}
>
	<!-- Both glyphs stay mounted and are driven by the root's data-state, so changes
	     animate via CSS transitions while the initial render (no prior style) stays still. -->
	<svg class="checkbox-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
		<path
			class="checkbox-check"
			d="M3.5 8.5L6.5 11.5L12.5 4.5"
			pathLength="1"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
		/>
		<path
			class="checkbox-dash"
			d="M4.5 8H11.5"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
		/>
	</svg>
</CheckboxPrimitive.Root>

<style>
	:global(.checkbox[data-invalid][data-state='unchecked']) {
		border-color: var(--status-danger-fg);
	}

	:global(.checkbox) {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex: none;
		width: 18px;
		height: 18px;
		padding: 2px;

		background: var(--surface-card);
		border: var(--border-hairline) solid var(--border-control);
		border-radius: var(--radius-xs);
		color: var(--text-on-accent);
		cursor: pointer;

		transition:
			background-color var(--duration-fast) var(--ease-standard),
			border-color var(--duration-fast) var(--ease-standard);

		&:hover:not(:disabled) {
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

		&[data-state='checked'],
		&[data-state='indeterminate'] {
			background: var(--checkbox-accent, var(--action-primary));
			border-color: var(--checkbox-accent, var(--action-primary));
		}
	}

	.checkbox-icon {
		width: 14px;
		height: 14px;
	}

	/* Check mark: draws itself in (stroke-dashoffset) when checked; on exit it
	   simply fades, then resets its stroke out of sight — exits stay quicker. */
	.checkbox-check {
		stroke-dasharray: 1 2;
		stroke-dashoffset: 1;
		opacity: 0;
		transition:
			opacity var(--duration-fast) var(--ease-in),
			stroke-dashoffset 0s linear var(--duration-fast);
	}

	:global(.checkbox[data-state='checked']) .checkbox-check {
		stroke-dashoffset: 0;
		opacity: 1;
		transition:
			opacity 0s,
			stroke-dashoffset var(--duration-normal) var(--ease-out);
	}

	/* Indeterminate dash grows out from the centre; also how check → indeterminate
	   reads as a morph (the check fades while the dash extends). */
	.checkbox-dash {
		transform-box: fill-box;
		transform-origin: center;
		scale: 0 1;
		opacity: 0;
		transition:
			scale var(--duration-fast) var(--ease-in),
			opacity var(--duration-fast) var(--ease-in);
	}

	:global(.checkbox[data-state='indeterminate']) .checkbox-dash {
		scale: 1 1;
		opacity: 1;
		transition:
			scale var(--duration-normal) var(--ease-spring),
			opacity var(--duration-instant) var(--ease-out);
	}

	/* Reduced motion: no stroke drawing or growth — the glyphs just crossfade. */
	@media (prefers-reduced-motion: reduce) {
		.checkbox-check,
		:global(.checkbox[data-state='checked']) .checkbox-check {
			stroke-dashoffset: 0;
			transition: opacity var(--duration-fast) var(--ease-standard);
		}

		.checkbox-dash,
		:global(.checkbox[data-state='indeterminate']) .checkbox-dash {
			scale: 1 1;
			transition: opacity var(--duration-fast) var(--ease-standard);
		}
	}

	/* Touch: grow the hit area to --touch-target without changing the drawn size. */
	@media (pointer: coarse) {
		:global(.checkbox) {
			position: relative;
		}

		:global(.checkbox::after) {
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
