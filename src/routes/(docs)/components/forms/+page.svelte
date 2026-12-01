<script lang="ts">
	import DocsPage from '../../../_demo/DocsPage.svelte';
	import DemoSection from '../../../_demo/DemoSection.svelte';
	import Specimens from '../../../_demo/Specimens.svelte';
	import Specimen from '../../../_demo/Specimen.svelte';
	import Icon from '../../../_demo/Icon.svelte';
	import Button from '$lib/components/Button/Button.svelte';
	import Label from '$lib/components/Label/Label.svelte';
	import Input from '$lib/components/Input/Input.svelte';
	import Textarea from '$lib/components/Textarea/Textarea.svelte';
	import Checkbox from '$lib/components/Checkbox/Checkbox.svelte';
	import Switch from '$lib/components/Switch/Switch.svelte';
	import Slider from '$lib/components/Slider/Slider.svelte';
	import TagsInput from '$lib/components/TagsInput/TagsInput.svelte';
	import Combobox from '$lib/components/Combobox/Combobox.svelte';
	import TimePicker from '$lib/components/TimePicker/TimePicker.svelte';
	import * as RadioGroup from '$lib/components/RadioGroup/index.js';
	import * as Select from '$lib/components/Select/index.js';
	import { FormField } from '$lib/components/FormField/index.js';
	import { NumberInput } from '$lib/components/NumberInput/index.js';

	const cities = [
		{ value: 'zurich', label: 'Zürich' },
		{ value: 'geneva', label: 'Genf' },
		{ value: 'basel', label: 'Basel' },
		{ value: 'bern', label: 'Bern' },
		{ value: 'lausanne', label: 'Lausanne' },
		{ value: 'lucerne', label: 'Luzern' },
		{ value: 'stgallen', label: 'St. Gallen' },
		{ value: 'winterthur', label: 'Winterthur' },
		{ value: 'rapperswil', label: 'Rapperswil' }
	];
	const spirits = [
		{ value: 'gin', label: 'Gin' },
		{ value: 'rum', label: 'Rum' },
		{ value: 'whisky', label: 'Whisky' },
		{ value: 'mezcal', label: 'Mezcal' }
	];
	const tables = [
		{ value: 'window', label: 'Fenster' },
		{ value: 'bar', label: 'Barplatz' },
		{ value: 'vip', label: 'VIP-Nische' }
	];
	const roles = [
		{ value: 'bartender', label: 'Barkeeper' },
		{ value: 'server', label: 'Service' },
		{ value: 'host', label: 'Empfang' },
		{ value: 'manager', label: 'Leitung' }
	];

	let name = $state('');
	let rate = $state<number | null>(null);
	let touched = $state(false);
	let agreed = $state(false);
	let amount = $state<number | null>(1250.5);
	let hours = $state<number | null>(8.5);
	let guests = $state<number | null>(null);
	let checked = $state(true);
	let indeterminate = $state(true);
	let delivery = $state('standard');
	let role = $state('');
	let invalidRole = $state('');
	let city = $state('');
	let picked = $state<string[]>(['gin']);
	let budget = $state(40);
	let range = $state([18, 26]);
	let freeTags = $state<string[]>(['cocktails']);
	let spiritTags = $state<string[]>(['gin']);
	let cappedTags = $state<string[]>(['vip', 'window']);
</script>

<DocsPage
	eyebrow="Komponenten"
	title="Formulare"
	lead="Jedes Bedienelement nimmt invalid und wird über FormField mit Label, Hilfetext und Fehler verbunden. Zahlen werden nie still verändert."
	sections={[
		{ id: 'form-field', label: 'FormField' },
		{ id: 'input', label: 'Input' },
		{ id: 'number-input', label: 'NumberInput' },
		{ id: 'textarea', label: 'Textarea' },
		{ id: 'checkbox', label: 'Checkbox' },
		{ id: 'radio', label: 'RadioGroup' },
		{ id: 'switch', label: 'Switch' },
		{ id: 'select', label: 'Select' },
		{ id: 'combobox', label: 'Combobox' },
		{ id: 'tags-input', label: 'TagsInput' },
		{ id: 'slider', label: 'Slider' },
		{ id: 'label', label: 'Label' }
	]}
>
	<DemoSection id="form-field" title="FormField" description="Gibt id, aria-describedby, aria-required und invalid an sein Bedienelement weiter. Fehler erst nach dem Verlassen des Felds zeigen. Ein ganzes Formular steht in der Beispiel-App unter Crown Lohn → Person hinzufügen.">
		<Specimens min="300px">
			<Specimen label="label + description + error (Feld verlassen)" stretch>
				<FormField label="Name" required description="Wie auf dem Lohnausweis." error={touched && !name.trim() ? 'Name fehlt.' : undefined}>
					{#snippet children(field)}
						<Input {...field} bind:value={name} autocomplete="name" onblur={() => (touched = true)} />
					{/snippet}
				</FormField>
				<FormField label="Stundenlohn" required error={touched && rate === null ? 'Stundenlohn fehlt — in CHF, z. B. 28.50.' : undefined}>
					{#snippet children(field)}
						<NumberInput {...field} currency="CHF" min={0} bind:value={rate} placeholder="0.00" />
					{/snippet}
				</FormField>
			</Specimen>
			<Specimen label="inline · andere Controls" stretch>
				<FormField label="Angaben geprüft" inline required error={agreed ? undefined : 'Bitte bestätigen, um zu speichern.'}>
					{#snippet children(field)}<Checkbox {...field} bind:checked={agreed} />{/snippet}
				</FormField>
				<FormField label="Team benachrichtigen" inline description="Per E-Mail an alle in der Schicht.">
					{#snippet children(field)}<Switch {...field} />{/snippet}
				</FormField>
				<FormField label="Arbeitsorte" error="Mindestens einen Ort wählen.">
					{#snippet children(field)}<Combobox {...field} type="multiple" options={cities} />{/snippet}
				</FormField>
				<FormField label="Schichtbeginn" description="24h, z. B. 1900 oder 19:00.">
					{#snippet children(field)}<TimePicker {...field} />{/snippet}
				</FormField>
			</Specimen>
		</Specimens>
	</DemoSection>

	<DemoSection id="input" title="Input">
		<Specimens min="220px">
			<Specimen label="sm / md / lg" stretch>
				<Input size="sm" placeholder="Klein" aria-label="Klein" />
				<Input size="md" placeholder="Mittel" aria-label="Mittel" />
				<Input size="lg" placeholder="Gross" aria-label="Gross" />
			</Specimen>
			<Specimen label="iconLeft" stretch>
				<Input type="search" placeholder="Mitarbeitende suchen…" aria-label="Suchen">
					{#snippet iconLeft()}<Icon name="search" />{/snippet}
				</Input>
				<Input type="email" placeholder="name@thecrownbar.ch" aria-label="E-Mail">
					{#snippet iconLeft()}<Icon name="mail" />{/snippet}
				</Input>
			</Specimen>
			<Specimen label="invalid / disabled" stretch>
				<Input invalid value="lea@" aria-label="Ungültig" />
				<Input disabled placeholder="Deaktiviert" aria-label="Deaktiviert" />
			</Specimen>
		</Specimens>
	</DemoSection>

	<DemoSection id="number-input" title="NumberInput" description="Versteht 1'250.50, 1.250,50 und 1250,5. Unlesbares oder Werte ausserhalb von min/max bleiben stehen und werden gemeldet, statt geändert. Pfeiltasten ändern den Wert, mit Shift ×10.">
		<Specimens min="220px">
			<Specimen label="currency CHF · value: {amount ?? 'null'}" stretch>
				<NumberInput currency="CHF" bind:value={amount} aria-label="Betrag" />
			</Specimen>
			<Specimen label="unit h · step 0.25 · 0–24" stretch>
				<NumberInput unit="h" step={0.25} min={0} max={24} bind:value={hours} aria-label="Stunden" />
			</Specimen>
			<Specimen label="decimals 0 · placeholder" stretch>
				<NumberInput decimals={0} unit="Pers." min={0} bind:value={guests} placeholder="0" aria-label="Gäste" />
			</Specimen>
			<Specimen label="sm / lg" stretch>
				<NumberInput size="sm" currency="CHF" value={42} aria-label="Klein" />
				<NumberInput size="lg" currency="CHF" value={1250} aria-label="Gross" />
			</Specimen>
			<Specimen label="invalid / disabled" stretch>
				<NumberInput currency="CHF" invalid value={-20} aria-label="Ungültig" />
				<NumberInput currency="CHF" disabled value={99} aria-label="Deaktiviert" />
			</Specimen>
		</Specimens>
	</DemoSection>

	<DemoSection id="textarea" title="Textarea">
		<Specimens min="280px">
			<Specimen label="default" stretch><Textarea placeholder="Notiz zu dieser Schicht…" aria-label="Notiz" /></Specimen>
			<Specimen label="invalid / disabled" stretch>
				<Textarea invalid value="?" aria-label="Ungültig" rows={2} />
				<Textarea disabled value="Gesperrt" aria-label="Deaktiviert" rows={2} />
			</Specimen>
		</Specimens>
	</DemoSection>

	<DemoSection id="checkbox" title="Checkbox">
		<Specimens>
			<Specimen label="unchecked / checked">
				<Checkbox aria-label="Nicht gewählt" />
				<Checkbox bind:checked aria-label="Gewählt" />
			</Specimen>
			<Specimen label="indeterminate"><Checkbox bind:indeterminate aria-label="Teilweise" /></Specimen>
			<Specimen label="mit Label">
				<div class="pair">
					<Checkbox id="cb-terms" />
					<Label for="cb-terms" size="sm">Bedingungen akzeptieren</Label>
				</div>
			</Specimen>
			<Specimen label="invalid / disabled">
				<Checkbox invalid aria-label="Ungültig" />
				<Checkbox disabled aria-label="Deaktiviert" />
				<Checkbox disabled checked aria-label="Deaktiviert, gewählt" />
			</Specimen>
		</Specimens>
	</DemoSection>

	<DemoSection id="radio" title="RadioGroup">
		<Specimens>
			<Specimen label="vertical · {delivery}">
				<RadioGroup.Root bind:value={delivery}>
					{#each [['standard', 'Standard'], ['express', 'Express'], ['pickup', 'Abholung']] as [v, l] (v)}
						<div class="pair">
							<RadioGroup.Item value={v} id="radio-{v}" />
							<Label for="radio-{v}" size="sm">{l}</Label>
						</div>
					{/each}
				</RadioGroup.Root>
			</Specimen>
			<Specimen label="horizontal">
				<RadioGroup.Root orientation="horizontal" value="b">
					{#each ['a', 'b', 'c'] as v (v)}
						<div class="pair">
							<RadioGroup.Item value={v} id="radio-h-{v}" />
							<Label for="radio-h-{v}" size="sm">{v.toUpperCase()}</Label>
						</div>
					{/each}
				</RadioGroup.Root>
			</Specimen>
			<Specimen label="invalid / disabled">
				<RadioGroup.Root orientation="horizontal" aria-label="Ungültig">
					<RadioGroup.Item value="a" invalid aria-label="Option A" />
					<RadioGroup.Item value="b" invalid aria-label="Option B" />
				</RadioGroup.Root>
				<RadioGroup.Root value="x" disabled aria-label="Deaktiviert">
					<RadioGroup.Item value="x" aria-label="Deaktivierte Option" />
				</RadioGroup.Root>
			</Specimen>
		</Specimens>
	</DemoSection>

	<DemoSection id="switch" title="Switch" description="Für Einstellungen, die sofort gelten. In Formularen mit Speichern-Button lieber eine Checkbox.">
		<Specimens>
			<Specimen label="off / on">
				<Switch aria-label="Aus" />
				<Switch checked aria-label="Ein" />
			</Specimen>
			<Specimen label="mit Label">
				<div class="pair">
					<Switch id="sw-notify" checked />
					<Label for="sw-notify" size="sm">Team benachrichtigen</Label>
				</div>
			</Specimen>
			<Specimen label="invalid / disabled">
				<Switch invalid aria-label="Ungültig" />
				<Switch disabled aria-label="Deaktiviert" />
			</Specimen>
		</Specimens>
	</DemoSection>

	<DemoSection id="select" title="Select" description="Für kurze, feste Listen. Ab etwa zehn Einträgen die Combobox mit Suche verwenden.">
		<Specimens min="220px">
			<Specimen label="default" stretch>
				<Select.Root type="single" bind:value={role} items={roles}>
					<Select.Trigger aria-label="Funktion"><Select.Value placeholder="Funktion wählen" /></Select.Trigger>
					<Select.Content>
						{#each roles as r (r.value)}<Select.Item value={r.value} label={r.label}>{r.label}</Select.Item>{/each}
					</Select.Content>
				</Select.Root>
			</Specimen>
			<Specimen label="invalid bis gewählt" stretch>
				<Select.Root type="single" bind:value={invalidRole} items={roles}>
					<Select.Trigger invalid={!invalidRole} aria-label="Funktion"><Select.Value placeholder="Funktion wählen" /></Select.Trigger>
					<Select.Content>
						{#each roles as r (r.value)}<Select.Item value={r.value} label={r.label}>{r.label}</Select.Item>{/each}
					</Select.Content>
				</Select.Root>
			</Specimen>
			<Specimen label="sm / disabled" stretch>
				<Select.Root type="single" items={roles}>
					<Select.Trigger size="sm" aria-label="Funktion klein"><Select.Value placeholder="Klein" /></Select.Trigger>
					<Select.Content>
						{#each roles as r (r.value)}<Select.Item value={r.value} label={r.label}>{r.label}</Select.Item>{/each}
					</Select.Content>
				</Select.Root>
				<Select.Root type="single" disabled>
					<Select.Trigger aria-label="Nicht verfügbar"><Select.Value placeholder="Nicht verfügbar" /></Select.Trigger>
					<Select.Content><Select.Item value="a">A</Select.Item></Select.Content>
				</Select.Root>
			</Specimen>
		</Specimens>
	</DemoSection>

	<DemoSection id="combobox" title="Combobox" description="Durchsuchbare Auswahl, einzeln oder mehrfach.">
		<Specimens min="240px">
			<Specimen label="single · {city || '—'}" stretch>
				<Combobox type="single" bind:value={city} options={cities} placeholder="Ort suchen…" />
			</Specimen>
			<Specimen label="multiple · {picked.length} gewählt" stretch>
				<Combobox type="multiple" bind:value={picked} options={spirits} placeholder="Spirituose suchen…" />
			</Specimen>
			<Specimen label="invalid / disabled" stretch>
				<Combobox options={cities} invalid placeholder="Ort suchen…" />
				<Combobox options={cities} disabled placeholder="Nicht verfügbar" />
			</Specimen>
		</Specimens>
	</DemoSection>

	<DemoSection id="tags-input" title="TagsInput" description="Freie Tags, Vorschläge oder beides. Enter oder Komma fügt hinzu, Backspace entfernt.">
		<Specimens min="300px">
			<Specimen label="frei · {freeTags.join(', ') || '—'}" stretch>
				<TagsInput bind:value={freeTags} placeholder="Tag hinzufügen…" />
			</Specimen>
			<Specimen label="Vorschläge + eigene · {spiritTags.join(', ') || '—'}" stretch>
				<TagsInput bind:value={spiritTags} options={spirits} placeholder="Spirituose hinzufügen…" />
			</Specimen>
			<Specimen label="max 2, nur Vorschläge" stretch>
				<TagsInput bind:value={cappedTags} options={tables} allowCustomTags={false} max={2} placeholder="Bis zu 2 wählen…" />
			</Specimen>
			<Specimen label="invalid / disabled" stretch>
				<TagsInput value={['falsch']} invalid placeholder="Tag hinzufügen…" />
				<TagsInput value={['gesperrt']} disabled />
			</Specimen>
		</Specimens>
	</DemoSection>

	<DemoSection id="slider" title="Slider">
		<Specimens min="280px">
			<Specimen label="single · {budget}" stretch><Slider bind:value={budget} /></Specimen>
			<Specimen label="range · {range[0]}–{range[1]} Uhr" stretch>
				<Slider type="multiple" bind:value={range} min={12} max={30} />
			</Specimen>
			<Specimen label="disabled" stretch><Slider value={30} disabled /></Specimen>
		</Specimens>
	</DemoSection>

	<DemoSection id="label" title="Label">
		<Specimens>
			<Specimen label="default"><Label>Vollständiger Name</Label></Specimen>
			<Specimen label="required"><Label required>E-Mail</Label></Specimen>
			<Specimen label="size sm"><Label size="sm">Notiz</Label></Specimen>
			<Specimen label="disabled"><Label disabled>Deaktiviert</Label></Specimen>
		</Specimens>
	</DemoSection>

	<p class="next">
		Alles zusammen in einem echten Formular:
		<Button variant="secondary" size="sm" href="/examples/lohn/mitarbeitende/neu">Person erfassen öffnen</Button>
	</p>
</DocsPage>

<style>
	.pair {
		display: flex;
		align-items: center;
		gap: var(--space-2);
	}

	.next {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-3);
		margin: 0;
		font-size: var(--size-sm);
		color: var(--text-secondary);
	}
</style>
