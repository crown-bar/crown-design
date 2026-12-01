<script lang="ts">
	import DocsPage from '../../../_demo/DocsPage.svelte';
	import Button from '$lib/components/Button/Button.svelte';
	import * as Select from '$lib/components/Select/index.js';
	import * as Dialog from '$lib/components/Dialog/index.js';
	import * as Sheet from '$lib/components/Sheet/index.js';
	import * as Popover from '$lib/components/Popover/index.js';
	import * as Tooltip from '$lib/components/Tooltip/index.js';
	import * as Menu from '$lib/components/Menu/index.js';
	import { ConfirmDialog } from '$lib/components/ConfirmDialog/index.js';

	type Side = 'left' | 'right' | 'top' | 'bottom';
	const sides: Side[] = ['top', 'right', 'bottom', 'left'];

	let dialogOpen = $state(false);
	let longOpen = $state(false);
	let confirmOpen = $state(false);
	let failOpen = $state(false);
	let paid = $state(false);
	const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
	let sheetOpen = $state(false);
	let sheetSide = $state<Side>('right');
	let role = $state('');
</script>

<DocsPage eyebrow="Motion-Lab" title="Overlays" lead="Popover je Seite, Tooltip-Provider, Menu, Select, Dialog, ConfirmDialog und Sheet von allen Seiten — zum Prüfen von Ein- und Austritt.">
	<div class="lab">
		<section>
			<p class="crown-eyebrow">Popover · per side</p>
			<div class="row">
				{#each sides as side (side)}
					<Popover.Root>
						<Popover.Trigger>
							{#snippet child({ props })}
								<Button {...props} variant="secondary" size="sm" data-lab-popover={side}
									>{side}</Button
								>
							{/snippet}
						</Popover.Trigger>
						<Popover.Content {side}>Opens on the {side}.</Popover.Content>
					</Popover.Root>
				{/each}
			</div>
		</section>

		<section>
			<p class="crown-eyebrow">Tooltip · shared provider (skip delay)</p>
			<Tooltip.Provider>
				<div class="row">
					{#each ['Export', 'Duplicate', 'Archive', 'Delete'] as label (label)}
						<Tooltip.Root>
							<Tooltip.Trigger>
								{#snippet child({ props })}
									<Button {...props} variant="secondary" size="sm" data-lab-tip={label}
										>{label}</Button
									>
								{/snippet}
							</Tooltip.Trigger>
							<Tooltip.Content>{label} selected</Tooltip.Content>
						</Tooltip.Root>
					{/each}
				</div>
			</Tooltip.Provider>
			<p class="crown-eyebrow" style="margin-top: var(--space-4)">Tooltip · standalone</p>
			<div class="row">
				<Tooltip.Root>
					<Tooltip.Trigger>
						{#snippet child({ props })}
							<Button {...props} variant="secondary" size="sm" data-lab-tip="solo">Solo</Button>
						{/snippet}
					</Tooltip.Trigger>
					<Tooltip.Content side="right">On its own</Tooltip.Content>
				</Tooltip.Root>
			</div>
		</section>

		<section>
			<p class="crown-eyebrow">Menu · Select</p>
			<div class="row">
				<Menu.Root>
					<Menu.Trigger>
						{#snippet child({ props })}
							<Button {...props} variant="secondary" size="sm" data-lab-menu>Actions</Button>
						{/snippet}
					</Menu.Trigger>
					<Menu.Content>
						<Menu.Item shortcut="⌘D">Duplicate shift</Menu.Item>
						<Menu.Item>Move to…</Menu.Item>
						<Menu.Item>Assign staff</Menu.Item>
						<Menu.Separator />
						<Menu.Item danger>Remove shift</Menu.Item>
					</Menu.Content>
				</Menu.Root>
				<div style="width: 220px">
					<Select.Root type="single" bind:value={role}>
						<Select.Trigger data-lab-select>
							<Select.Value placeholder="Choose a role" />
						</Select.Trigger>
						<Select.Content>
							<Select.Item value="bartender">Bartender</Select.Item>
							<Select.Item value="server">Server</Select.Item>
							<Select.Item value="host">Host</Select.Item>
							<Select.Item value="manager">Manager</Select.Item>
						</Select.Content>
					</Select.Root>
				</div>
			</div>
		</section>

		<section>
			<p class="crown-eyebrow">Dialog · Sheet</p>
			<div class="row">
				<Button variant="secondary" size="sm" data-lab-dialog onclick={() => (dialogOpen = true)}>
					Dialog
				</Button>
				{#each sides as side (side)}
					<Button
						variant="secondary"
						size="sm"
						data-lab-sheet={side}
						onclick={() => {
							sheetSide = side;
							sheetOpen = true;
						}}>Sheet {side}</Button
					>
				{/each}
			</div>
			<Dialog.Root bind:open={dialogOpen}>
				<Dialog.Content eyebrow="Confirm" title="Delete event?">
					This removes the event and its shifts.
					{#snippet footer()}
						<Button variant="secondary" onclick={() => (dialogOpen = false)}>Cancel</Button>
						<Button onclick={() => (dialogOpen = false)}>Delete</Button>
					{/snippet}
				</Dialog.Content>
			</Dialog.Root>
			<div class="row">
				<Button variant="secondary" size="sm" data-lab-dialog-long onclick={() => (longOpen = true)}>Long dialog</Button>
				<Button variant="secondary" size="sm" data-lab-confirm onclick={() => (confirmOpen = true)}>
					{paid ? 'Bezahlt' : 'Als bezahlt markieren'}
				</Button>
				<Button variant="danger" size="sm" data-lab-confirm-fail onclick={() => (failOpen = true)}>Löschen (schlägt fehl)</Button>
			</div>
			<Dialog.Root bind:open={longOpen}>
				<Dialog.Content
					title="Mitarbeitendenvereinbarung Arbeitszeiterfassung Sommersaison"
					description="Bitte vor der ersten Schicht lesen."
				>
					{#each Array(14) as _, i (i)}
						<p>Absatz {i + 1}: Arbeitszeiten werden pro Schicht erfasst; Pausen über 30 Minuten gelten nicht als Arbeitszeit.</p>
					{/each}
					{#snippet footer()}
						<Button variant="secondary" onclick={() => (longOpen = false)}>Später</Button>
						<Button onclick={() => (longOpen = false)}>Gelesen</Button>
					{/snippet}
				</Dialog.Content>
			</Dialog.Root>
			<ConfirmDialog
				bind:open={confirmOpen}
				title="Lohnlauf November als bezahlt markieren?"
				description="Die Lohnabrechnungen werden an 12 Mitarbeitende verschickt. Das lässt sich nicht rückgängig machen."
				confirmLabel="Als bezahlt markieren"
				onConfirm={async () => {
					await wait(1200);
					paid = true;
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
			<Sheet.Root bind:open={sheetOpen}>
				<Sheet.Content side={sheetSide} eyebrow="Roster" title="Edit shift" size={320}>
					Sheet from the {sheetSide}.
				</Sheet.Content>
			</Sheet.Root>
		</section>
	</div>
</DocsPage>

<style>
	.lab {
		display: flex;
		flex-direction: column;
		gap: var(--space-10);
	}

	.row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-3);
		margin-top: var(--space-3);
	}
</style>
