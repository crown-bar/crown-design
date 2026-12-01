<script lang="ts">
	import { CalendarDateTime, Time, toCalendarDate, toTime, toCalendarDateTime, today, getLocalTimeZone } from '@internationalized/date';
	import type { CalendarDate, DateValue } from '@internationalized/date';
	import DatePicker from '../DatePicker/DatePicker.svelte';
	import TimePicker from '../TimePicker/TimePicker.svelte';
	import { labels } from '../../labels.js';

	type Size = 'sm' | 'md' | 'lg';

	interface Props {
		value?: CalendarDateTime;
		onValueChange?: (value: CalendarDateTime | undefined) => void;
		minValue?: CalendarDate;
		maxValue?: CalendarDate;
		disabled?: boolean;
		size?: Size;
		class?: string;
		/** Id of the date input (FormField's label points here). */
		id?: string;
		/** Danger border + aria-invalid. Pair with FormField's error text. */
		invalid?: boolean;
		'aria-describedby'?: string;
		'aria-labelledby'?: string;
		'aria-required'?: boolean;
		/** Names of the two parts, read after the field label. */
		dateLabel?: string;
		timeLabel?: string;
	}

	let {
		value = $bindable(),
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
		dateLabel = labels.date,
		timeLabel = labels.time
	}: Props = $props();

	const uid = $props.id();
	const dateNameId = `datetime-${uid}-date`;
	const timeNameId = `datetime-${uid}-time`;
	const labelPrefix = $derived(ariaLabelledby ? ariaLabelledby + ' ' : '');

	const dateValue = $derived(value ? toCalendarDate(value) : undefined);
	const timeValue = $derived(value ? toTime(value) : undefined);

	function setValue(next: CalendarDateTime | undefined) {
		value = next;
		onValueChange?.(next);
	}

	function handleDateChange(next: DateValue | undefined) {
		setValue(next ? toCalendarDateTime(toCalendarDate(next), timeValue ?? new Time(0, 0)) : undefined);
	}

	function handleTimeChange(next: Time | undefined) {
		const baseDate = dateValue ?? today(getLocalTimeZone());
		setValue(toCalendarDateTime(baseDate, next ?? new Time(0, 0)));
	}
</script>

<div class="datetime-picker datetime-picker--{size}{className ? ' ' + className : ''}">
	<span id={dateNameId} class="datetime-sr">{dateLabel}</span>
	<span id={timeNameId} class="datetime-sr">{timeLabel}</span>
	<DatePicker
		{id}
		{invalid}
		aria-describedby={ariaDescribedby}
		aria-labelledby="{labelPrefix}{dateNameId}"
		aria-required={ariaRequired}
		value={dateValue}
		onValueChange={handleDateChange}
		{minValue}
		{maxValue}
		{disabled}
		{size}
		class="datetime-picker-date"
	/>
	<TimePicker
		id={id ? `${id}-time` : undefined}
		{invalid}
		aria-describedby={ariaDescribedby}
		aria-labelledby="{labelPrefix}{timeNameId}"
		aria-required={ariaRequired}
		value={timeValue}
		onValueChange={handleTimeChange}
		{disabled}
		{size}
		class="datetime-picker-time"
	/>
</div>

<style>
	/* Visually hidden, still read: names the parts of a composite field. */
	.datetime-sr {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
	.datetime-picker {
		display: flex;
		align-items: stretch;
	}

	:global(.datetime-picker-date) {
		flex: 1;
		min-width: 0;
		border-top-right-radius: 0 !important;
		border-bottom-right-radius: 0 !important;
		border-right: none !important;
	}

	:global(.datetime-picker-time) {
		flex: none;
		border-top-left-radius: 0 !important;
		border-bottom-left-radius: 0 !important;
	}
</style>
