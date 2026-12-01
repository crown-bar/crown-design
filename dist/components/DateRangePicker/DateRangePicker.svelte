<script lang="ts">
	import { labels } from '../../labels.js';
	import { DateRangePicker as DateRangePickerPrimitive, Portal } from 'bits-ui';
	import type { ComponentProps } from 'svelte';
	import CalendarHeader from '../Calendar/CalendarHeader.svelte';
	import CalendarHeading from '../Calendar/CalendarHeading.svelte';
	import CalendarPrevButton from '../Calendar/CalendarPrevButton.svelte';
	import CalendarNextButton from '../Calendar/CalendarNextButton.svelte';
	import RangeCalendarGrid from './RangeCalendarGrid.svelte';
	import CalendarMonths from '../Calendar/CalendarMonths.svelte';

	type Size = 'sm' | 'md' | 'lg';

	interface Props extends Omit<ComponentProps<typeof DateRangePickerPrimitive.Root>, 'children'> {
		size?: Size;
		class?: string;
		/** Accessible name of the calendar button. */
		triggerLabel?: string;
		/** Id of the start input (FormField's label points here). */
		id?: string;
		/** Danger border + aria-invalid. Pair with FormField's error text. */
		invalid?: boolean;
		'aria-describedby'?: string;
		'aria-labelledby'?: string;
		'aria-required'?: boolean;
		/** Names of the two halves, read after the field label. */
		startLabel?: string;
		endLabel?: string;
	}

	let {
		size = 'md',
		value = $bindable(),
		placeholder = $bindable(),
		open = $bindable(false),
		disabled = false,
		locale = 'de-CH',
		weekStartsOn = 1,
		triggerLabel = labels.openCalendar,
		id,
		invalid = false,
		'aria-describedby': ariaDescribedby,
		'aria-labelledby': ariaLabelledby,
		'aria-required': ariaRequired,
		startLabel = labels.rangeStart,
		endLabel = labels.rangeEnd,
		class: className = '',
		...rest
	}: Props = $props();

	const uid = $props.id();
	const startNameId = `date-range-${uid}-start`;
	const endNameId = `date-range-${uid}-end`;
	const labelPrefix = $derived(ariaLabelledby ? ariaLabelledby + ' ' : '');

	function openOnFieldClick(e: MouseEvent) {
		if (disabled) return;
		if ((e.target as HTMLElement).closest('.date-picker-trigger')) return;
		open = true;
	}
</script>

<DateRangePickerPrimitive.Root
	bind:value
	bind:placeholder
	bind:open
	{disabled}
	{locale}
	{weekStartsOn}
	{...rest}
>
	<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
	<!-- Pointer-only convenience: every action here is already keyboard-reachable via the segments and the trigger button below. -->
	<div
		class="date-field date-field--{size}{invalid ? ' date-field--invalid' : ''}{className ? ' ' + className : ''}"
		onclick={openOnFieldClick}
	>
		<span id={startNameId} class="date-range-sr">{startLabel}</span>
		<span id={endNameId} class="date-range-sr">{endLabel}</span>
		<DateRangePickerPrimitive.Input
			type="start"
			class="date-picker-input"
			{id}
			aria-describedby={ariaDescribedby}
			aria-labelledby="{labelPrefix}{startNameId}"
			aria-required={ariaRequired || undefined}
			aria-invalid={invalid || undefined}
		>
			{#snippet children({ segments })}
				{#each segments as { part, value: segmentValue }, i (i)}
					{#if part === 'literal'}
						<span class="date-field-literal">{segmentValue}</span>
					{:else}
						<DateRangePickerPrimitive.Segment {part} class="date-field-segment">
							{segmentValue}
						</DateRangePickerPrimitive.Segment>
					{/if}
				{/each}
			{/snippet}
		</DateRangePickerPrimitive.Input>
		<span class="date-range-separator" aria-hidden="true">–</span>
		<DateRangePickerPrimitive.Input
			type="end"
			class="date-picker-input"
			aria-describedby={ariaDescribedby}
			aria-labelledby="{labelPrefix}{endNameId}"
			aria-required={ariaRequired || undefined}
			aria-invalid={invalid || undefined}
		>
			{#snippet children({ segments })}
				{#each segments as { part, value: segmentValue }, i (i)}
					{#if part === 'literal'}
						<span class="date-field-literal">{segmentValue}</span>
					{:else}
						<DateRangePickerPrimitive.Segment {part} class="date-field-segment">
							{segmentValue}
						</DateRangePickerPrimitive.Segment>
					{/if}
				{/each}
			{/snippet}
		</DateRangePickerPrimitive.Input>
		<DateRangePickerPrimitive.Trigger
			class="date-picker-trigger"
			disabled={disabled || undefined}
			aria-label={triggerLabel}
		>
			<svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
				<rect x="2.5" y="3.5" width="11" height="10" rx="1.5" stroke="currentColor" stroke-width="1.3" />
				<path d="M2.5 6.5H13.5" stroke="currentColor" stroke-width="1.3" />
				<path d="M5.5 2V4.2" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" />
				<path d="M10.5 2V4.2" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" />
			</svg>
		</DateRangePickerPrimitive.Trigger>
	</div>
	<Portal>
		<DateRangePickerPrimitive.Content class="date-picker-content" sideOffset={6}>
			<DateRangePickerPrimitive.Calendar>
				{#snippet children({ months, weekdays })}
					<CalendarHeader>
						<CalendarPrevButton />
						<CalendarHeading />
						<CalendarNextButton />
					</CalendarHeader>
					<CalendarMonths {months}>
						{#each months as month (month.value.toString())}
							<RangeCalendarGrid {month} {weekdays} />
						{/each}
					</CalendarMonths>
				{/snippet}
			</DateRangePickerPrimitive.Calendar>
		</DateRangePickerPrimitive.Content>
	</Portal>
</DateRangePickerPrimitive.Root>

<style>
	:global(.date-field.date-field--invalid) {
		border-color: var(--status-danger-fg);

		&:has(:focus-visible) {
			outline-color: var(--status-danger-fg);
		}
	}

	/* Visually hidden, still read: names the parts of a composite field. */
	.date-range-sr {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
	:global(.date-picker-input) {
		display: flex;
		align-items: center;
		gap: 2px;
		flex: none;
		min-width: 0;
	}

	.date-range-separator {
		flex: none;
		color: var(--text-secondary);
		padding: 0 2px;
	}

	:global(.date-picker-trigger) {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex: none;
		width: 24px;
		height: 24px;
		margin-left: var(--space-1);

		background: transparent;
		border: none;
		border-radius: var(--radius-xs);
		color: var(--text-secondary);
		cursor: pointer;

		transition: background var(--duration-fast) var(--ease-standard);

		& svg {
			width: 15px;
			height: 15px;
		}

		&:hover:not(:disabled) {
			background: var(--surface-hover);
			color: var(--text-primary);
		}

		&:focus-visible {
			outline: var(--border-thick) solid var(--focus-ring);
			outline-offset: -2px;
		}

		&:disabled {
			cursor: not-allowed;
			opacity: var(--opacity-disabled);
		}
	}

	:global(.date-picker-content) {
		background: var(--surface-card);
		border: var(--border-hairline) solid var(--border-default);
		border-radius: var(--radius-md);
		box-shadow: var(--shadow-md);
		padding: var(--space-4);
		z-index: var(--z-popover);

		/* Panel motion — shared enter in styles/motion.css (keyframes, so a
		   panel that flips side drifts from the side it actually landed on). */
		transform-origin: var(--bits-floating-transform-origin);
		animation: var(--crown-panel-enter);
	}

	:global(.date-picker-content[data-ending-style]) {
		opacity: 0;
		scale: calc((1 + var(--motion-scale-in)) / 2);
		animation: none;
		transition:
			opacity var(--duration-fast) var(--ease-in),
			scale var(--duration-fast) var(--ease-in);
	}

	:global(.date-field) {
		display: inline-flex;
		align-items: center;
		width: 100%;

		background: var(--surface-card);
		border: var(--border-hairline) solid var(--border-control);
		border-radius: var(--radius-sm);
		padding: 0 var(--space-2) 0 var(--space-3);

		transition: border-color var(--duration-fast) var(--ease-standard);

		&:hover:not(:has(.date-picker-input[data-disabled])) {
			border-color: var(--border-control-hover);
		}

		&:has(:focus-visible) {
			border-color: var(--border-control-hover);
			outline: var(--border-thick) solid var(--focus-ring);
			outline-offset: 1px;
		}
	}

	:global(.date-field:has(.date-picker-input[data-invalid])) {
		border-color: var(--status-danger-fg);
	}

	:global(.date-field:has(.date-picker-input[data-invalid]):has(:focus-visible)) {
		border-color: var(--status-danger-fg);
		outline-color: var(--status-danger-fg);
	}

	:global(.date-field:has(.date-picker-input[data-disabled])) {
		background: var(--surface-sunken);
		border-color: var(--border-subtle);
		cursor: not-allowed;
	}

	:global(.date-field--sm) {
		height: var(--control-height-sm);
	}

	:global(.date-field--md) {
		height: var(--control-height-md);
	}

	:global(.date-field--lg) {
		height: var(--control-height-lg);
	}

	:global(.date-field-segment) {
		padding: 0 1px;
		border-radius: var(--radius-xs);

		font-family: var(--font-sans);
		font-size: var(--size-sm);
		color: var(--text-primary);
		text-align: center;

		outline: none;

		&:hover:not([data-disabled]) {
			background: var(--surface-hover);
		}

		&:focus:not([data-disabled]) {
			background: var(--action-primary);
			color: var(--text-on-accent);
		}

		&[data-disabled] {
			color: var(--text-disabled);
		}
	}

	:global(.date-field-literal) {
		color: var(--text-secondary);
	}

	/* iOS Safari zooms the page when focusing text entry under 16px */
	@media (pointer: coarse) {
		:global(.date-field-segment) {
			font-size: var(--size-md);
		}
	}

	/* Touch: grow the hit area to 44×44 without changing the drawn size. */
	@media (pointer: coarse) {
		:global(.date-picker-trigger) {
			position: relative;
		}

		:global(.date-picker-trigger::after) {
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
