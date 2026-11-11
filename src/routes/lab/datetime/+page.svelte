<script lang="ts">
	import { Calendar, DatePicker, DateRangePicker, TimePicker, DateTimePicker } from '$lib/index.js';
	import { Time } from '@internationalized/date';

	let dark = $state(false);
	let time = $state<Time | undefined>(new Time(19, 0));

	$effect(() => {
		if (dark) document.documentElement.setAttribute('data-theme', 'dark');
		else document.documentElement.removeAttribute('data-theme');
	});
</script>

<main class="lab">
	<header class="row">
		<h1 class="crown-eyebrow">Lab · Date/time motion</h1>
		<button type="button" id="theme-toggle" onclick={() => (dark = !dark)}>{dark ? 'Light' : 'Dark'}</button>
	</header>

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
</main>

<style>
	.lab {
		min-height: 100vh;
		padding: var(--space-8);
		background: var(--surface-page);
		color: var(--text-primary);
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
