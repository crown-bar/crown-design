<script lang="ts">
	import DocsPage from '../../../_demo/DocsPage.svelte';
	import DemoSection from '../../../_demo/DemoSection.svelte';
	import Specimens from '../../../_demo/Specimens.svelte';
	import Specimen from '../../../_demo/Specimen.svelte';
	import Icon from '../../../_demo/Icon.svelte';
	import Button from '$lib/components/Button/Button.svelte';
	import Checkbox from '$lib/components/Checkbox/Checkbox.svelte';
	import Label from '$lib/components/Label/Label.svelte';
	import Input from '$lib/components/Input/Input.svelte';
	import DatePicker from '$lib/components/DatePicker/DatePicker.svelte';
	import TimePicker from '$lib/components/TimePicker/TimePicker.svelte';
	import Combobox from '$lib/components/Combobox/Combobox.svelte';
	import { FormField } from '$lib/components/FormField/index.js';
	import { ConfirmDialog } from '$lib/components/ConfirmDialog/index.js';
	import { toast } from '$lib/components/Toaster/index.js';
	import * as Dialog from '$lib/components/Dialog/index.js';
	import * as Sheet from '$lib/components/Sheet/index.js';
	import * as Popover from '$lib/components/Popover/index.js';
	import * as Tooltip from '$lib/components/Tooltip/index.js';
	import * as Menu from '$lib/components/Menu/index.js';
	import * as Select from '$lib/components/Select/index.js';

	type Side = 'top' | 'right' | 'bottom' | 'left';
	const sides: Side[] = ['top', 'right', 'bottom', 'left'];

	let dialogOpen = $state(false);
	let formDialogOpen = $state(false);
	let longOpen = $state(false);
	let confirmOpen = $state(false);
	let failOpen = $state(false);
	let paid = $state(false);
	let sheetOpen = $state(false);
	let sheetSide = $state<Side>('right');
	let layersDialogOpen = $state(false);
	let layersSheetOpen = $state(false);
	let filterActive = $state(true);
	let filterOpen = $state(false);
	let lastAction = $state('—');

	const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
	const roles = [
		{ value: 'bartender', label: 'Barkeeper' },
		{ value: 'server', label: 'Service' },
		{ value: 'host', label: 'Empfang' }
	];
	const staff = ['Lea Meier', 'Jonas Keller', 'Sara Brunner', 'Nico Frei', 'Mia Huber'].map((n) => ({ value: n }));
</script>

{#snippet panels(host: string)}
	<div class="form">
		<Select.Root type="single" items={roles}>
			<Select.Trigger aria-label="Funktion"><Select.Value placeholder="Funktion wählen" /></Select.Trigger>
			<Select.Content>
				{#each roles as r (r.value)}<Select.Item value={r.value} label={r.label}>{r.label}</Select.Item>{/each}
			</Select.Content>
		</Select.Root>
		<DatePicker />
		<TimePicker />
		<Input placeholder="Notiz" aria-label="Notiz" />
		<div class="toolbar">
			<Menu.Root>
				<Menu.Trigger>
					{#snippet child({ props })}<Button {...props} variant="secondary" size="sm">Menu</Button>{/snippet}
				</Menu.Trigger>
				<Menu.Content>
					<Menu.Item>Duplizieren</Menu.Item>
					<Menu.Separator />
					<Menu.Item danger>Entfernen</Menu.Item>
				</Menu.Content>
			</Menu.Root>
			<Popover.Root>
				<Popover.Trigger>
					{#snippet child({ props })}<Button {...props} variant="secondary" size="sm">Popover</Button>{/snippet}
				</Popover.Trigger>
				<Popover.Content>Liegt über dem {host}.</Popover.Content>
			</Popover.Root>
			<Tooltip.Root>
				<Tooltip.Trigger>
					{#snippet child({ props })}<Button {...props} variant="secondary" size="sm">Tooltip</Button>{/snippet}
				</Tooltip.Trigger>
				<Tooltip.Content>Liegt darüber</Tooltip.Content>
			</Tooltip.Root>
		</div>
	</div>
{/snippet}

<DocsPage
	eyebrow="Komponenten"
	title="Overlays"
	lead="Alles, was über der Seite liegt. Schwebende Panels liegen immer über Dialogen und Sheets — Select, Menu und Picker funktionieren also auch darin."
	sections={[
		{ id: 'dialog', label: 'Dialog' },
		{ id: 'confirm-dialog', label: 'ConfirmDialog' },
		{ id: 'sheet', label: 'Sheet' },
		{ id: 'popover', label: 'Popover' },
		{ id: 'tooltip', label: 'Tooltip' },
		{ id: 'menu', label: 'Menu' },
		{ id: 'layers', label: 'Ebenen' }
	]}
>
	<DemoSection id="dialog" title="Dialog" description="Header und Footer bleiben stehen, der Inhalt scrollt. showClose ist Standard.">
		<Specimens>
			<Specimen label="einfach">
				<Button variant="secondary" onclick={() => (dialogOpen = true)}>Dialog öffnen</Button>
			</Specimen>
			<Specimen label="mit Formular">
				<Button variant="secondary" onclick={() => (formDialogOpen = true)}>Schicht hinzufügen</Button>
			</Specimen>
			<Specimen label="langer Inhalt">
				<Button variant="secondary" onclick={() => (longOpen = true)}>Vereinbarung lesen</Button>
			</Specimen>
		</Specimens>

		<Dialog.Root bind:open={dialogOpen}>
			<Dialog.Content eyebrow="Event" title="Hochzeit Keller" description="Samstag, 18:00 · Seeterrasse · 86 Gäste">
				<p class="dialog-text">Apéro ab 18:00, Dinner 19:30, Bar bis 02:00. Signature-Drink: «Rosenquarz» (Gin, Rhabarber, Rosé).</p>
				{#snippet footer()}
					<Button onclick={() => (dialogOpen = false)}>Fertig</Button>
				{/snippet}
			</Dialog.Content>
		</Dialog.Root>

		<Dialog.Root bind:open={formDialogOpen}>
			<Dialog.Content title="Schicht hinzufügen" width={480}>
				<div class="form">
					<FormField label="Funktion" required>
						{#snippet children(field)}
							<Select.Root type="single" items={roles}>
								<Select.Trigger {...field}><Select.Value placeholder="Funktion wählen" /></Select.Trigger>
								<Select.Content>
									{#each roles as r (r.value)}<Select.Item value={r.value} label={r.label}>{r.label}</Select.Item>{/each}
								</Select.Content>
							</Select.Root>
						{/snippet}
					</FormField>
					<div class="form-row">
						<FormField label="Datum">{#snippet children(field)}<DatePicker {...field} />{/snippet}</FormField>
						<FormField label="Beginn">{#snippet children(field)}<TimePicker {...field} />{/snippet}</FormField>
					</div>
					<FormField label="Person">{#snippet children(field)}<Combobox {...field} options={staff} placeholder="Suchen…" />{/snippet}</FormField>
				</div>
				{#snippet footer()}
					<Button variant="ghost" onclick={() => (formDialogOpen = false)}>Abbrechen</Button>
					<Button
						onclick={() => {
							formDialogOpen = false;
							toast({ tone: 'success', title: 'Schicht hinzugefügt' });
						}}>Hinzufügen</Button
					>
				{/snippet}
			</Dialog.Content>
		</Dialog.Root>

		<Dialog.Root bind:open={longOpen}>
			<Dialog.Content title="Vereinbarung Arbeitszeiterfassung Sommersaison" description="Bitte vor der ersten Schicht lesen.">
				{#each Array(14) as _, i (i)}
					<p class="dialog-text">§ {i + 1} — Arbeitszeiten werden pro Schicht erfasst; Pausen über 30 Minuten gelten nicht als Arbeitszeit.</p>
				{/each}
				{#snippet footer()}
					<Button variant="secondary" onclick={() => (longOpen = false)}>Später</Button>
					<Button onclick={() => (longOpen = false)}>Gelesen</Button>
				{/snippet}
			</Dialog.Content>
		</Dialog.Root>
	</DemoSection>

	<DemoSection id="confirm-dialog" title="ConfirmDialog" description="Für Fragen, die beantwortet werden müssen. onConfirm darf ein Promise liefern: der Button wird busy, bei Fehler bleibt der Dialog offen. Abbrechen hat den Startfokus.">
		<Specimens>
			<Specimen label="primary, async">
				<Button variant="secondary" onclick={() => (confirmOpen = true)} disabled={paid}>
					{paid ? 'Bezahlt' : 'Als bezahlt markieren'}
				</Button>
				{#if paid}<Button size="sm" variant="ghost" onclick={() => (paid = false)}>Zurücksetzen</Button>{/if}
			</Specimen>
			<Specimen label="danger, schlägt fehl">
				<Button variant="danger" onclick={() => (failOpen = true)}>Event löschen</Button>
			</Specimen>
		</Specimens>
		<ConfirmDialog
			bind:open={confirmOpen}
			title="Lohnlauf November als bezahlt markieren?"
			description="Die Lohnabrechnungen werden an 12 Mitarbeitende verschickt. Das lässt sich nicht rückgängig machen."
			confirmLabel="Als bezahlt markieren"
			onConfirm={async () => {
				await wait(1200);
				paid = true;
				toast({ tone: 'success', title: 'Lohnlauf November bezahlt' });
			}}
		/>
		<ConfirmDialog
			bind:open={failOpen}
			tone="danger"
			title="Event «Firmenapéro Weber AG» löschen?"
			description="Das Event und alle 6 Schichten werden entfernt."
			confirmLabel="Löschen"
			onConfirm={async () => {
				await wait(800);
				throw new Error('offline');
			}}
		/>
	</DemoSection>

	<DemoSection id="sheet" title="Sheet" description="Für Details und Bearbeiten neben der Liste. Auf dem Handy der Ersatz für die Seitenleiste.">
		<Specimens>
			{#each sides as side (side)}
				<Specimen label="side={side}">
					<Button
						variant="secondary"
						onclick={() => {
							sheetSide = side;
							sheetOpen = true;
						}}>Von {({ top: 'oben', right: 'rechts', bottom: 'unten', left: 'links' })[side]}</Button
					>
				</Specimen>
			{/each}
		</Specimens>
		<Sheet.Root bind:open={sheetOpen}>
			<Sheet.Content side={sheetSide} eyebrow="Dienstplan" title="Schicht bearbeiten">
				<div class="form">
					<FormField label="Beginn">{#snippet children(field)}<TimePicker {...field} />{/snippet}</FormField>
					<FormField label="Person">{#snippet children(field)}<Combobox {...field} options={staff} placeholder="Suchen…" />{/snippet}</FormField>
				</div>
				{#snippet footer()}
					<Button variant="ghost" onclick={() => (sheetOpen = false)}>Abbrechen</Button>
					<Button onclick={() => (sheetOpen = false)}>Speichern</Button>
				{/snippet}
			</Sheet.Content>
		</Sheet.Root>
	</DemoSection>

	<DemoSection id="popover" title="Popover" description="Für kleine, nicht-modale Inhalte wie Filter. Kippt automatisch, wenn kein Platz ist.">
		<Specimens>
			<Specimen label="Filter">
				<Popover.Root bind:open={filterOpen}>
					<Popover.Trigger>
						{#snippet child({ props })}
							<Button {...props} variant="secondary" size="sm">Filter{filterActive ? ' · 1' : ''}</Button>
						{/snippet}
					</Popover.Trigger>
					<Popover.Content width={260}>
						<div class="popover-body">
							<p class="crown-eyebrow">Filtern nach</p>
							<div class="pair">
								<Checkbox id="pop-active" bind:checked={filterActive} />
								<Label for="pop-active" size="sm">Nur aktive Personen</Label>
							</div>
							<div class="pair">
								<Checkbox id="pop-open" />
								<Label for="pop-open" size="sm">Mit offenen Schichten</Label>
							</div>
							<Button size="sm" onclick={() => (filterOpen = false)}>Anwenden</Button>
						</div>
					</Popover.Content>
				</Popover.Root>
			</Specimen>
			{#each sides as side (side)}
				<Specimen label="side={side}">
					<Popover.Root>
						<Popover.Trigger>
							{#snippet child({ props })}<Button {...props} variant="ghost" size="sm">{side}</Button>{/snippet}
						</Popover.Trigger>
						<Popover.Content {side}>Öffnet {side}.</Popover.Content>
					</Popover.Root>
				</Specimen>
			{/each}
		</Specimens>
	</DemoSection>

	<DemoSection id="tooltip" title="Tooltip" description="Nur Ergänzung, nie die einzige Quelle einer Information. Gruppen in Tooltip.Provider: der zweite Tooltip erscheint ohne Verzögerung.">
		<Specimens>
			<Specimen label="Icon-Buttons im Provider" wide>
				<Tooltip.Provider>
					<div class="toolbar">
						{#each [['edit', 'Bearbeiten'], ['copy', 'Duplizieren'], ['download', 'Als CSV exportieren'], ['trash', 'Löschen']] as [icon, label] (icon)}
							<Tooltip.Root>
								<Tooltip.Trigger>
									{#snippet child({ props })}
										<button {...props} class="icon-btn" aria-label={label}><Icon name={icon as 'edit'} /></button>
									{/snippet}
								</Tooltip.Trigger>
								<Tooltip.Content>{label}</Tooltip.Content>
							</Tooltip.Root>
						{/each}
					</div>
				</Tooltip.Provider>
			</Specimen>
		</Specimens>
	</DemoSection>

	<DemoSection id="menu" title="Menu" description="Aktionen zu einem Objekt. Destruktives zuletzt, abgetrennt. Letzte Aktion: {lastAction}">
		<Specimens>
			<Specimen label="Gruppen, Icons, Kürzel">
				<Menu.Root>
					<Menu.Trigger>
						{#snippet child({ props })}<Button {...props} variant="secondary" size="sm">Aktionen</Button>{/snippet}
					</Menu.Trigger>
					<Menu.Content>
						<Menu.Group>
							<Menu.GroupHeading>Schicht</Menu.GroupHeading>
							<Menu.Item onSelect={() => (lastAction = 'Bearbeiten')}>
								{#snippet icon()}<Icon name="edit" />{/snippet}
								Bearbeiten
							</Menu.Item>
							<Menu.Item shortcut="⌘D" onSelect={() => (lastAction = 'Duplizieren')}>
								{#snippet icon()}<Icon name="copy" />{/snippet}
								Duplizieren
							</Menu.Item>
							<Menu.Item disabled>
								{#snippet icon()}<Icon name="users" />{/snippet}
								Tauschen (gesperrt)
							</Menu.Item>
						</Menu.Group>
						<Menu.Separator />
						<Menu.Item danger onSelect={() => (lastAction = 'Löschen')}>
							{#snippet icon()}<Icon name="trash" />{/snippet}
							Löschen
						</Menu.Item>
					</Menu.Content>
				</Menu.Root>
			</Specimen>
			<Specimen label="align end, Icon-Trigger">
				<Menu.Root>
					<Menu.Trigger>
						{#snippet child({ props })}
							<button {...props} class="icon-btn" aria-label="Weitere Aktionen"><Icon name="more" /></button>
						{/snippet}
					</Menu.Trigger>
					<Menu.Content align="end">
						<Menu.Item onSelect={() => (lastAction = 'Archivieren')}>Archivieren</Menu.Item>
						<Menu.Item onSelect={() => (lastAction = 'Teilen')}>Teilen</Menu.Item>
					</Menu.Content>
				</Menu.Root>
			</Specimen>
		</Specimens>
	</DemoSection>

	<DemoSection id="layers" title="Ebenen" description="Prüfstand: Select, Picker, Menu, Popover und Tooltip in einem Dialog bzw. Sheet müssen darüber erscheinen.">
		<Specimens>
			<Specimen label="Panels im Dialog">
				<Button variant="secondary" onclick={() => (layersDialogOpen = true)}>Dialog öffnen</Button>
			</Specimen>
			<Specimen label="Panels im Sheet">
				<Button variant="secondary" onclick={() => (layersSheetOpen = true)}>Sheet öffnen</Button>
			</Specimen>
		</Specimens>
		<Dialog.Root bind:open={layersDialogOpen}>
			<Dialog.Content eyebrow="Ebenen" title="Schwebende Panels im Dialog">
				{@render panels('Dialog')}
				{#snippet footer()}<Button onclick={() => (layersDialogOpen = false)}>Fertig</Button>{/snippet}
			</Dialog.Content>
		</Dialog.Root>
		<Sheet.Root bind:open={layersSheetOpen}>
			<Sheet.Content side="right" eyebrow="Ebenen" title="Schwebende Panels im Sheet">
				{@render panels('Sheet')}
				{#snippet footer()}<Button onclick={() => (layersSheetOpen = false)}>Fertig</Button>{/snippet}
			</Sheet.Content>
		</Sheet.Root>
	</DemoSection>
</DocsPage>

<style>
	.dialog-text {
		margin: 0 0 var(--space-3);
		font-size: var(--size-sm);
		line-height: var(--leading-normal);
		color: var(--text-secondary);
	}

	.form {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
	}

	.form-row {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(160px, 100%), 1fr));
		gap: var(--space-3);
	}

	.popover-body {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--space-3);
	}

	.pair {
		display: flex;
		align-items: center;
		gap: var(--space-2);
	}

	.toolbar {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
	}

	.icon-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: var(--control-height-md);
		height: var(--control-height-md);
		padding: 0;

		background: transparent;
		border: var(--border-hairline) solid var(--border-default);
		border-radius: var(--radius-sm);
		color: var(--text-primary);
		cursor: pointer;

		&:focus-visible {
			outline: var(--border-thick) solid var(--focus-ring);
			outline-offset: 2px;
		}
	}

	@media (hover: hover) {
		.icon-btn:hover {
			background: var(--surface-hover);
		}
	}
</style>
