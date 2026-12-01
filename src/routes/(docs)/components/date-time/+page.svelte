<script lang="ts">
	import DocsPage from '../../../_demo/DocsPage.svelte';
	import DemoSection from '../../../_demo/DemoSection.svelte';
	import Specimens from '../../../_demo/Specimens.svelte';
	import Specimen from '../../../_demo/Specimen.svelte';
	import Calendar from '$lib/components/Calendar/Calendar.svelte';
	import DateField from '$lib/components/DateField/DateField.svelte';
	import TimeField from '$lib/components/TimeField/TimeField.svelte';
	import DatePicker from '$lib/components/DatePicker/DatePicker.svelte';
	import DateRangePicker from '$lib/components/DateRangePicker/DateRangePicker.svelte';
	import TimePicker from '$lib/components/TimePicker/TimePicker.svelte';
	import DateTimePicker from '$lib/components/DateTimePicker/DateTimePicker.svelte';
	import DateTimeRangePicker, { type DateTimeRangeValue } from '$lib/components/DateTimeRangePicker/DateTimeRangePicker.svelte';
	import { CalendarDate, CalendarDateTime, Time, getLocalTimeZone, today, toCalendarDateTime, type DateValue } from '@internationalized/date';

	const todayDate = today(getLocalTimeZone());
	const weekday = todayDate.toDate(getLocalTimeZone()).getDay();
	const nextFriday = todayDate.add({ days: (5 - weekday + 7) % 7 });

	let calendarValue = $state<DateValue | undefined>(todayDate);
	let clockIn = $state<Time | undefined>(new Time(9, 0));
	let shiftStart = $state<Time | undefined>(new Time(19, 0));
	let eventDate = $state<CalendarDate | undefined>(todayDate.add({ days: 4 }));
	let payPeriod = $state<{ start: CalendarDate; end: CalendarDate } | undefined>({
		start: todayDate.set({ day: 1 }),
		end: todayDate.add({ months: 1 }).set({ day: 1 }).subtract({ days: 1 })
	});
	let reminder = $state<CalendarDateTime | undefined>(toCalendarDateTime(todayDate, new Time(14, 30)));
	let shift = $state<DateTimeRangeValue>({
		start: toCalendarDateTime(nextFriday, new Time(18, 0)),
		end: toCalendarDateTime(nextFriday.add({ days: 1 }), new Time(2, 0))
	});

	const fmt = (v: { toString(): string } | undefined) => v?.toString() ?? '—';
	// Closed Sunday and Monday.
	const closed = (d: DateValue) => {
		const day = d.toDate(getLocalTimeZone()).getDay();
		return day === 0 || day === 1;
	};
</script>

<DocsPage
	eyebrow="Komponenten"
	title="Datum & Zeit"
	lead="Schweizer Standard: de-CH, Woche ab Montag, 24 Stunden. Ein Klick irgendwo ins Feld öffnet den Picker; Tippen in die Segmente geht trotzdem. Auf Touchgeräten öffnet TimePicker die native Zeitauswahl."
	sections={[
		{ id: 'calendar', label: 'Calendar' },
		{ id: 'date-picker', label: 'DatePicker' },
		{ id: 'date-range-picker', label: 'DateRangePicker' },
		{ id: 'time-picker', label: 'TimePicker' },
		{ id: 'date-time-picker', label: 'DateTimePicker' },
		{ id: 'date-time-range-picker', label: 'DateTimeRangePicker' },
		{ id: 'fields', label: 'DateField & TimeField' }
	]}
>
	<DemoSection id="calendar" title="Calendar">
		<Specimens min="300px">
			<Specimen label="value · {fmt(calendarValue)}"><Calendar bind:value={calendarValue} /></Specimen>
			<Specimen label="Sonntag & Montag geschlossen"><Calendar isDateUnavailable={closed} /></Specimen>
			<Specimen label="numberOfMonths={2}" wide><Calendar numberOfMonths={2} /></Specimen>
		</Specimens>
	</DemoSection>

	<DemoSection id="date-picker" title="DatePicker">
		<Specimens min="240px">
			<Specimen label="minValue = heute · {fmt(eventDate)}" stretch><DatePicker bind:value={eventDate} minValue={todayDate} /></Specimen>
			<Specimen label="invalid" stretch><DatePicker invalid /></Specimen>
			<Specimen label="disabled" stretch><DatePicker value={todayDate} disabled /></Specimen>
		</Specimens>
	</DemoSection>

	<DemoSection id="date-range-picker" title="DateRangePicker" description="Zwei Monate nebeneinander, solange Platz ist.">
		<Specimens min="320px">
			<Specimen label="Lohnperiode · {fmt(payPeriod?.start)} → {fmt(payPeriod?.end)}" stretch>
				<DateRangePicker bind:value={payPeriod} />
			</Specimen>
		</Specimens>
	</DemoSection>

	<DemoSection id="time-picker" title="TimePicker" description="Freie Eingabe wird beim Verlassen gelesen: 1900, 19, 7.30pm, 19:00.">
		<Specimens min="200px">
			<Specimen label="sm · {fmt(shiftStart)}" stretch><TimePicker size="sm" bind:value={shiftStart} /></Specimen>
			<Specimen label="md" stretch><TimePicker /></Specimen>
			<Specimen label="lg" stretch><TimePicker size="lg" /></Specimen>
			<Specimen label="invalid / disabled" stretch>
				<TimePicker value={new Time(9, 0)} invalid />
				<TimePicker value={new Time(9, 0)} disabled />
			</Specimen>
		</Specimens>
	</DemoSection>

	<DemoSection id="date-time-picker" title="DateTimePicker">
		<Specimens min="320px">
			<Specimen label="Erinnerung · {fmt(reminder)}" stretch><DateTimePicker bind:value={reminder} /></Specimen>
		</Specimens>
	</DemoSection>

	<DemoSection id="date-time-range-picker" title="DateTimeRangePicker" description="Für Schichten. Endet sie nach Mitternacht, einfach den nächsten Tag wählen. Stapelt sich unter 36rem Breite.">
		<Specimens min="320px">
			<Specimen label="Schicht · {fmt(shift.start)} → {fmt(shift.end)}" stretch>
				<DateTimeRangePicker bind:value={shift} minValue={todayDate} />
			</Specimen>
		</Specimens>
	</DemoSection>

	<DemoSection id="fields" title="DateField & TimeField" description="Nur die Segmente, ohne Overlay — für dichte Tabellen und Tastatur-Profis.">
		<Specimens min="200px">
			<Specimen label="DateField sm / md / lg" stretch>
				<DateField size="sm" />
				<DateField />
				<DateField size="lg" />
			</Specimen>
			<Specimen label="DateField invalid / disabled" stretch>
				<DateField value={todayDate} validate={() => 'Pflichtfeld'} />
				<DateField value={todayDate} disabled />
			</Specimen>
			<Specimen label="TimeField · Stempeln {fmt(clockIn)}" stretch>
				<TimeField size="sm" bind:value={clockIn} />
				<TimeField />
				<TimeField size="lg" />
			</Specimen>
			<Specimen label="TimeField invalid / disabled" stretch>
				<TimeField value={new Time(9, 0)} validate={() => 'Pflichtfeld'} />
				<TimeField value={new Time(9, 0)} disabled />
			</Specimen>
		</Specimens>
	</DemoSection>
</DocsPage>
