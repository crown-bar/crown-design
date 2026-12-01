<script lang="ts">
	import { Switch as SwitchPrimitive } from 'bits-ui';
	import type { ComponentProps } from 'svelte';

	interface Props extends ComponentProps<typeof SwitchPrimitive.Root> {
		/** Override the accent color. */
		color?: string;
		/** Mark as invalid: danger border + aria-invalid. Pair with FormField's error text — colour alone never carries the message. */
		invalid?: boolean;
	}

	let {
		checked = $bindable(false),
		color,
		invalid = false,
		class: className = '',
		...rest
	}: Props = $props();
</script>

<SwitchPrimitive.Root
	bind:checked
	class="switch{className ? ' ' + className : ''}"
	style={color ? `--switch-accent: ${color}` : undefined}
	aria-invalid={invalid || undefined}
	data-invalid={invalid ? true : undefined}
	{...rest}
>
	<SwitchPrimitive.Thumb class="switch-thumb" />
</SwitchPrimitive.Root>

<style>
	:global(.switch) {
		display: inline-flex;
		align-items: center;
		flex: none;
		width: 40px;
		height: 22px;
		padding: 3px;

		background: var(--border-control);
		border: none;
		border-radius: var(--radius-pill);
		cursor: pointer;

		transition: background-color var(--duration-fast) var(--ease-standard);

		&:hover:not(:global(:disabled)) {
			background: var(--border-control-hover);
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
			background: var(--switch-accent, var(--action-primary));
		}
	}

	:global(.switch[data-state='checked']:hover:not(:disabled)) {
		background: color-mix(in srgb, var(--switch-accent, var(--action-primary)) 85%, var(--crown-black));
	}

	/* The track has no border, so invalid draws a 1px ring where one would sit. */
	:global(.switch[data-invalid][data-state='unchecked']) {
		box-shadow: 0 0 0 1px var(--status-danger-fg);
	}

	:global(.switch-thumb) {
		width: 16px;
		height: 16px;
		flex: none;

		background: var(--surface-card);
		border: var(--border-hairline) solid var(--border-default);
		border-radius: 50%;
		box-shadow: var(--shadow-xs);

		translate: 0 0;
		/* Spring carries a hair of overshoot so the thumb "lands" — a tactile
		   confirmation. Under reduced motion the token falls back to standard. */
		transition: translate var(--duration-slow) var(--ease-spring);

		&[data-state='checked'] {
			translate: 18px 0;
		}
	}

	/* Touch: grow the hit area to --touch-target without changing the drawn size. */
	@media (pointer: coarse) {
		:global(.switch) {
			position: relative;
		}

		:global(.switch::after) {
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
