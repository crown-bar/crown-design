<script lang="ts">
	import DocsPage from '../../../_demo/DocsPage.svelte';
	import { Calendar, DatePicker, DateRangePicker, TimePicker, DateTimePicker } from '$lib/index.js';
	import { Time } from '@internationalized/date';

	let time = $state<Time | undefined>(new Time(19, 0));
</script>

<DocsPage eyebrow="Motion-Lab" title="Datum & Zeit" lead="Kalender und Picker zum Prüfen der Panel-Animation, auch beim Kippen.">
	<div class="lab">
		<section class="row">
			<div id="cal-single"><Calendar /></div>
			<div id="cal-double"><Calendar numberOfMonths={2} /></div>
		</section>

		<section class="col">
			<div id="dp"><DatePicker /></div>
			<div id="drp"><DateRangePicker /></div>
			<div id="tp"><TimePicker bind:value={time} /></div>
			<div id="dtp"><DateTimePicker /></div>
		</section>
	</div>
</DocsPage>

<style>
	.lab {
		display: flex;
		flex-direction: column;
		gap: var(--space-8);
	}
	.row {
		display: flex;
		gap: var(--space-6);
		align-items: flex-start;
		flex-wrap: wrap;
	}
	.col {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
		max-width: 320px;
	}
</style>
