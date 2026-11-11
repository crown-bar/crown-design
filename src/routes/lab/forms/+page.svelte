<script lang="ts">
	import {
		Button,
		Checkbox,
		Switch,
		Slider,
		Input,
		Textarea,
		Label,
		TagsInput,
		Combobox,
		RadioGroup
	} from '$lib';

	let checked = $state(true);
	let indeterminate = $state(false);
	let unchecked = $state(false);
	let sw = $state(true);
	let radio = $state('a');
	let single = $state(40);
	let range = $state([20, 70]);
	let tags = $state(['Gin', 'Tonic']);
	let combo = $state('');
	let multi = $state<string[]>(['negroni']);
	let dark = $state(false);

	const drinks = [
		{ value: 'negroni', label: 'Negroni' },
		{ value: 'martini', label: 'Martini' },
		{ value: 'spritz', label: 'Spritz' },
		{ value: 'sour', label: 'Whisky Sour' }
	];

	function toggleDark() {
		dark = !dark;
		if (dark) document.documentElement.setAttribute('data-theme', 'dark');
		else document.documentElement.removeAttribute('data-theme');
	}
</script>

<main class="lab">
	<header>
		<h1>Forms motion lab</h1>
		<Button variant="ghost" size="sm" onclick={toggleDark}>{dark ? 'Light' : 'Dark'}</Button>
	</header>

	<section>
		<Button id="btn-primary">Primary</Button>
		<Button variant="secondary">Secondary</Button>
		<Button variant="ghost">Ghost</Button>
		<Button variant="danger">Danger</Button>
	</section>

	<section>
		<Label><Checkbox id="cb-checked" bind:checked /> Checked</Label>
		<Label><Checkbox id="cb-unchecked" bind:checked={unchecked} /> Unchecked</Label>
		<Label><Checkbox id="cb-ind" bind:checked={unchecked} bind:indeterminate /> Indeterminate-able</Label>
		<Button size="sm" variant="secondary" onclick={() => (indeterminate = !indeterminate)}>Toggle indeterminate</Button>
	</section>

	<section>
		<Switch id="sw" bind:checked={sw} />
		<RadioGroup.Root bind:value={radio} class="lab-radio">
			<Label><RadioGroup.Item value="a" id="r-a" /> A</Label>
			<Label><RadioGroup.Item value="b" id="r-b" /> B</Label>
			<Label><RadioGroup.Item value="c" id="r-c" /> C</Label>
		</RadioGroup.Root>
	</section>

	<section class="col">
		<Slider bind:value={single} />
		<Slider type="multiple" bind:value={range} />
	</section>

	<section class="col">
		<Input placeholder="Input" />
		<Textarea placeholder="Textarea" />
		<TagsInput bind:value={tags} options={drinks} />
		<Combobox options={drinks} bind:value={combo} />
		<Combobox type="multiple" options={drinks} bind:value={multi} />
	</section>
</main>

<style>
	.lab {
		max-width: 560px;
		margin: 0 auto;
		padding: var(--space-8) var(--space-4);
		display: grid;
		gap: var(--space-6);
		font-family: var(--font-sans);
		color: var(--text-primary);
	}
	header {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
	h1 {
		font-size: var(--size-lg);
		margin: 0;
	}
	section {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-4);
		align-items: center;
	}
	.col {
		flex-direction: column;
		align-items: stretch;
	}
	:global(.lab-radio) {
		display: flex;
		gap: var(--space-4);
	}
	:global(body) {
		background: var(--surface-page, var(--surface-card));
	}
</style>
