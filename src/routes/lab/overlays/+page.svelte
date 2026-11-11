<script lang="ts">
	import Button from '$lib/components/Button/Button.svelte';
	import * as Select from '$lib/components/Select/index.js';
	import * as Dialog from '$lib/components/Dialog/index.js';
	import * as Sheet from '$lib/components/Sheet/index.js';
	import * as Popover from '$lib/components/Popover/index.js';
	import * as Tooltip from '$lib/components/Tooltip/index.js';
	import * as Menu from '$lib/components/Menu/index.js';

	type Side = 'left' | 'right' | 'top' | 'bottom';
	const sides: Side[] = ['top', 'right', 'bottom', 'left'];

	let dialogOpen = $state(false);
	let sheetOpen = $state(false);
	let sheetSide = $state<Side>('right');
	let role = $state('');
	let dark = $state(false);

	$effect(() => {
		if (dark) document.documentElement.setAttribute('data-theme', 'dark');
		else document.documentElement.removeAttribute('data-theme');
	});
</script>

<main class="lab">
	<header class="row">
		<h1 class="crown-eyebrow">Lab · Overlays motion</h1>
		<Button variant="secondary" size="sm" onclick={() => (dark = !dark)}>
			{dark ? 'Light' : 'Dark'}
		</Button>
	</header>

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
		<Sheet.Root bind:open={sheetOpen}>
			<Sheet.Content side={sheetSide} eyebrow="Roster" title="Edit shift" size={320}>
				Sheet from the {sheetSide}.
			</Sheet.Content>
		</Sheet.Root>
	</section>
</main>

<style>
	.lab {
		max-width: 960px;
		margin: 0 auto;
		padding: var(--space-10) var(--space-6);
		display: flex;
		flex-direction: column;
		gap: var(--space-10);
		min-height: 100vh;
		background: var(--surface-page);
		color: var(--text-primary);
	}

	.row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-3);
		margin-top: var(--space-3);
	}

	header.row {
		justify-content: space-between;
		margin-top: 0;
	}

	h1 {
		margin: 0;
	}
</style>
