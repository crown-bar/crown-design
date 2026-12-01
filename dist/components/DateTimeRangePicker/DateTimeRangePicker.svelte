<script lang="ts">
	import { toCalendarDate } from '@internationalized/date';
	import type { CalendarDate, CalendarDateTime } from '@internationalized/date';
	import DateTimePicker from '../DateTimePicker/DateTimePicker.svelte';
	import { labels } from '../../labels.js';

	type Size = 'sm' | 'md' | 'lg';

	export interface DateTimeRangeValue {
		start?: CalendarDateTime;
		end?: CalendarDateTime;
	}

	interface Props {
		value?: DateTimeRangeValue;
		onValueChange?: (value: DateTimeRangeValue) => void;
		minValue?: CalendarDate;
		maxValue?: CalendarDate;
		disabled?: boolean;
		size?: Size;
		class?: string;
		/** Id of the start date input (FormField's label points here). */
		id?: string;
		/** Danger border + aria-invalid. Pair with FormField's error text. */
		invalid?: boolean;
		'aria-describedby'?: string;
		'aria-labelledby'?: string;
		'aria-required'?: boolean;
		startLabel?: string;
		endLabel?: string;
	}

	let {
		value = $bindable({}),
		onValueChange,
		minValue,
		maxValue,
		disabled = false,
		size = 'md',
		class: className = '',
		id,
		invalid = false,
		'aria-describedby': ariaDescribedby,
		'aria-labelledby': ariaLabelledby,
		'aria-required': ariaRequired,
		startLabel = labels.rangeStart,
		endLabel = labels.rangeEnd
	}: Props = $props();

	const uid = $props.id();
	const startNameId = `datetime-range-${uid}-start`;
	const endNameId = `datetime-range-${uid}-end`;
	const labelPrefix = $derived(ariaLabelledby ? ariaLabelledby + ' ' : '');

	function setRange(next: DateTimeRangeValue) {
		value = next;
		onValueChange?.(next);
	}

	function handleStartChange(start: CalendarDateTime | undefined) {
		setRange({ ...value, start });
	}

	function handleEndChange(end: CalendarDateTime | undefined) {
		setRange({ ...value, end });
	}

	const endMinValue = $derived(value.start ? toCalendarDate(value.start) : minValue);
	const startMaxValue = $derived(value.end ? toCalendarDate(value.end) : maxValue);
</script>

<div class="datetime-range-picker datetime-range-picker--{size}{className ? ' ' + className : ''}">
	<div class="datetime-range-layout">
		<span id={startNameId} class="datetime-range-part">{startLabel}</span>
		<DateTimePicker
			{id}
			{invalid}
			aria-describedby={ariaDescribedby}
			aria-labelledby="{labelPrefix}{startNameId}"
			aria-required={ariaRequired}
			value={value.start}
			onValueChange={handleStartChange}
			{minValue}
			maxValue={startMaxValue}
			{disabled}
			{size}
			class="datetime-range-start"
		/>
		<span class="datetime-range-separator" aria-hidden="true">
			<svg viewBox="0 0 16 16" fill="none">
				<path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" />
			</svg>
		</span>
		<span id={endNameId} class="datetime-range-part">{endLabel}</span>
		<DateTimePicker
			value={value.end}
			onValueChange={handleEndChange}
			minValue={endMinValue}
			{invalid}
			aria-describedby={ariaDescribedby}
			aria-labelledby="{labelPrefix}{endNameId}"
			aria-required={ariaRequired}
			{maxValue}
			{disabled}
			{size}
			class="datetime-range-end"
		/>
	</div>
</div>

<style>
	/* Width-driven, not viewport-driven: the same form can sit in a wide
	   Dialog or a phone column. A filled date+time half needs ~230px with
	   mouse sizing and ~260px with the 16px touch text, so below 36rem the
	   halves stack, each on its own row with a visible Von/Bis, instead of
	   the date segments sliding under the time field. */
	.datetime-range-picker {
		container: datetime-range / inline-size;
		width: 100%;
	}

	.datetime-range-layout {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr);
		align-items: center;
		column-gap: var(--space-3);
		row-gap: var(--space-2);
	}

	.datetime-range-part {
		font-size: var(--size-sm);
		font-weight: var(--weight-medium);
		color: var(--text-secondary);
	}

	.datetime-range-separator {
		display: none;
		color: var(--text-secondary);

		& svg {
			width: 16px;
			height: 16px;
		}
	}

	@container datetime-range (width >= 36rem) {
		.datetime-range-layout {
			grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
		}

		/* Visually hidden, still read: names the halves after the field label. */
		.datetime-range-part {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip-path: inset(50%);
			white-space: nowrap;
		}

		.datetime-range-separator {
			display: inline-flex;
		}
	}
</style>
