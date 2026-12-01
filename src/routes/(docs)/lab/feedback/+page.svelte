<script lang="ts">
	import DocsPage from '../../../_demo/DocsPage.svelte';
	import { toasterSettings } from '../../../_demo/toaster.svelte.js';
	import { toast } from '$lib/components/Toaster/index.js';
	import * as Tabs from '$lib/components/Tabs/index.js';
	import * as Accordion from '$lib/components/Accordion/index.js';
	import * as Select from '$lib/components/Select/index.js';
	import Button from '$lib/components/Button/Button.svelte';
	import Progress from '$lib/components/Progress/Progress.svelte';
	import Spinner from '$lib/components/Spinner/Spinner.svelte';
	import Alert from '$lib/components/Alert/Alert.svelte';
	import Avatar from '$lib/components/Avatar/Avatar.svelte';
	import { Skeleton } from '$lib/components/Skeleton/index.js';
	import { TextReveal } from '$lib/components/TextReveal/index.js';
	import { onDestroy } from 'svelte';

	const positions = ['top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-center', 'bottom-right'] as const;
	let progress = $state(30);
	let indeterminate = $state(false);
	let showAlert = $state(false);
	let avatarSrc = $state<string | undefined>(undefined);
	let n = 0;
	const tones = ['neutral', 'success', 'warning', 'danger', 'info'] as const;

	// The Toaster lives in the root layout; put it back where the rest of the site expects it.
	onDestroy(() => (toasterSettings.position = 'bottom-right'));

	function push() {
		n++;
		toast({ title: `Toast ${n}`, description: 'Schicht für Samstag gespeichert.', tone: tones[n % tones.length] });
	}

	let reveals: (ReturnType<typeof TextReveal> | undefined)[] = $state([]);
	const replayReveals = () => reveals.forEach((r) => r?.replay());

	// Same 660ms total for every variant; only the fade/move split and travel change.
	const revealVariants = [
		{ name: 'Default', note: 'fade 160 · move 320 · 16px', fade: undefined, move: undefined, shift: undefined },
		{ name: 'Long fade, short move', note: 'fade 480 · move 200 · 4px', fade: '480ms', move: '200ms', shift: '4px' },
		{ name: 'Short fade, long move', note: 'fade 120 · move 480 · 12px', fade: '120ms', move: '480ms', shift: '12px' },
		{ name: 'Big rise', note: 'fade 320 · move 320 · 16px', fade: '320ms', move: '320ms', shift: '16px' },
		{ name: 'Previous default', note: 'fade 320 · move 320 · 8px', fade: '320ms', move: '320ms', shift: '8px' },
		{ name: 'Snappy cascade', note: 'fade 160 · move 200 · 8px — lots of stagger', fade: '160ms', move: '200ms', shift: '8px' }
	];
</script>

<DocsPage eyebrow="Motion-Lab" title="Feedback" lead="Toasts an jeder Position, TextReveal-Varianten, Tabs, Accordion, Progress und Alerts.">
	<div class="lab">
		<section class="toolbar">
			<Button size="sm" id="push" onclick={push}>Toast</Button>
			<Button size="sm" variant="secondary" id="sticky" onclick={() => toast({ title: 'Bleibt', description: 'Bis er geschlossen wird.', duration: Infinity })}>Ohne Ablauf</Button>
			<Button size="sm" variant="secondary" id="undo" onclick={() => toast({ title: 'Schicht gelöscht', description: 'Samstag, 22:00–03:00 · Bar', tone: 'success', action: { label: 'Rückgängig', onClick: () => toast('Schicht wiederhergestellt') } })}>Mit Rückgängig</Button>
			<Button size="sm" variant="secondary" id="error" onclick={() => toast({ title: 'Lohnexport fehlgeschlagen', description: 'Die Bank hat drei Datensätze abgelehnt.', tone: 'danger' })}>Fehler</Button>
			<Button size="sm" variant="ghost" id="clear" onclick={() => toast.dismiss()}>Alle schliessen</Button>
			<div class="position">
				<Select.Root type="single" bind:value={toasterSettings.position} items={positions.map((p) => ({ value: p, label: p }))}>
					<Select.Trigger size="sm" aria-label="Toast-Position"><Select.Value /></Select.Trigger>
					<Select.Content>
						{#each positions as p (p)}<Select.Item value={p} label={p}>{p}</Select.Item>{/each}
					</Select.Content>
				</Select.Root>
			</div>
		</section>

		<section class="reveals">
			<div><Button size="sm" variant="secondary" id="replay-reveal" onclick={replayReveals}>TextReveal abspielen</Button></div>
			{#each revealVariants as v, i (v.name)}
				<div class="reveal">
					<span class="crown-eyebrow">{v.name} — {v.note}</span>
					<TextReveal bind:this={reveals[i * 2]} as="h2" text="The Crown Bar" class="crown-display" style="font-size: var(--size-display-lg)" fadeDuration={v.fade} moveDuration={v.move} shift={v.shift} />
					<TextReveal bind:this={reveals[i * 2 + 1]} as="h3" text="Event Planning Overview" style="margin: 0; font-family: var(--font-sans); font-weight: var(--weight-bold); font-size: var(--size-display-sm); line-height: var(--leading-tight); letter-spacing: var(--tracking-display)" fadeDuration={v.fade} moveDuration={v.move} shift={v.shift} />
				</div>
			{/each}
		</section>

		<Tabs.Root value="overview">
			<Tabs.List>
				<Tabs.Trigger value="overview">Übersicht</Tabs.Trigger>
				<Tabs.Trigger value="shifts">Schichten diese Woche</Tabs.Trigger>
				<Tabs.Trigger value="payroll" disabled>Lohn</Tabs.Trigger>
				<Tabs.Trigger value="x">X</Tabs.Trigger>
			</Tabs.List>
			<Tabs.Content value="overview">Übersicht</Tabs.Content>
			<Tabs.Content value="shifts">Schichten</Tabs.Content>
			<Tabs.Content value="x">X</Tabs.Content>
		</Tabs.Root>

		<Tabs.Root value="venue" orientation="vertical">
			<Tabs.List>
				<Tabs.Trigger value="venue">Lokal</Tabs.Trigger>
				<Tabs.Trigger value="staff">Team</Tabs.Trigger>
				<Tabs.Trigger value="billing">Abrechnung</Tabs.Trigger>
			</Tabs.List>
			<Tabs.Content value="venue">Lokal</Tabs.Content>
			<Tabs.Content value="staff">Team</Tabs.Content>
			<Tabs.Content value="billing">Abrechnung</Tabs.Content>
		</Tabs.Root>

		<Accordion.Root type="single" value="a">
			<Accordion.Item value="a">
				<Accordion.Trigger>Öffnungszeiten</Accordion.Trigger>
				<Accordion.Content>Di–Sa 17:00–00:30. Sonntag und Montag geschlossen. Private Events nach Absprache.</Accordion.Content>
			</Accordion.Item>
			<Accordion.Item value="b">
				<Accordion.Trigger>Catering</Accordion.Trigger>
				<Accordion.Content>Mobile Bar für 20–400 Gäste rund um den Zürichsee. Menüs pro Event abgestimmt.</Accordion.Content>
			</Accordion.Item>
		</Accordion.Root>

		<section class="stack">
			<div class="toolbar">
				<Button size="sm" variant="secondary" id="p-rand" onclick={() => (progress = Math.round(Math.random() * 100))}>Zufälliger Fortschritt</Button>
				<Button size="sm" variant="secondary" id="p-ind" onclick={() => (indeterminate = !indeterminate)}>Unbestimmt umschalten</Button>
			</div>
			<Progress value={indeterminate ? null : progress} label="Dienstplan besetzt" showValue />
			<Spinner label="Wird geladen" />
			<Skeleton width={200} animation="wave" />
		</section>

		<section class="stack">
			<Alert tone="info" title="Beim Laden da">Darf beim Laden nicht animieren.</Alert>
			<div><Button size="sm" variant="secondary" id="alert" onclick={() => (showAlert = !showAlert)}>Alert umschalten</Button></div>
			{#if showAlert}
				<Alert tone="danger" title="Export fehlgeschlagen" onclose={() => (showAlert = false)}>Bitte gleich nochmals versuchen.</Alert>
			{/if}
		</section>

		<section class="toolbar">
			<Avatar name="Kevin L" src={avatarSrc} size={48} />
			<Avatar name="Broken Img" src="/does-not-exist.png" size={48} />
			<Button size="sm" variant="secondary" id="avatar" onclick={() => (avatarSrc = `https://picsum.photos/seed/${Math.random()}/96`)}>Avatar laden</Button>
		</section>
	</div>
</DocsPage>

<style>
	.lab {
		display: grid;
		gap: var(--space-10);
		max-width: 760px;
	}

	.toolbar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-2);
	}

	.position {
		width: 180px;
	}

	.reveals {
		display: grid;
		gap: var(--space-6);
	}

	.reveal {
		display: grid;
		gap: var(--space-2);
	}

	.stack {
		display: grid;
		gap: var(--space-3);
	}
</style>
