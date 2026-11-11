<script lang="ts">
	import { Toaster, toast } from '$lib/components/Toaster/index.js';
	import * as Tabs from '$lib/components/Tabs/index.js';
	import * as Accordion from '$lib/components/Accordion/index.js';
	import Progress from '$lib/components/Progress/Progress.svelte';
	import Spinner from '$lib/components/Spinner/Spinner.svelte';
	import Alert from '$lib/components/Alert/Alert.svelte';
	import Avatar from '$lib/components/Avatar/Avatar.svelte';
	import { Skeleton } from '$lib/components/Skeleton/index.js';

	type Pos = 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';
	let position = $state<Pos>('bottom-right');
	let progress = $state(30);
	let indeterminate = $state(false);
	let showAlert = $state(false);
	let avatarSrc = $state<string | undefined>(undefined);
	let n = 0;
	const tones = ['neutral', 'success', 'warning', 'danger', 'info'] as const;

	function push() {
		n++;
		toast({ title: `Toast ${n}`, description: 'Shift saved for Saturday.', tone: tones[n % tones.length] });
	}

	let dark = $state(false);
	$effect(() => {
		document.documentElement.dataset.theme = dark ? 'dark' : 'light';
	});
</script>

<main style="padding: 32px; display: grid; gap: 40px; max-width: 760px; color: var(--text-primary); background: var(--surface-page); min-height: 100vh;">
	<div style="display:flex; gap:8px; flex-wrap:wrap">
		<button id="dark" onclick={() => (dark = !dark)}>Toggle dark</button>
		<button id="push" onclick={push}>Push toast</button>
		<button id="sticky" onclick={() => toast({ title: 'Sticky', description: 'Stays until dismissed', duration: Infinity })}>Sticky toast</button>
		<button id="clear" onclick={() => toast.dismiss()}>Dismiss all</button>
		<select bind:value={position}>
			{#each ['top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-center', 'bottom-right'] as p (p)}
				<option value={p}>{p}</option>
			{/each}
		</select>
	</div>

	<Tabs.Root value="overview">
		<Tabs.List>
			<Tabs.Trigger value="overview">Overview</Tabs.Trigger>
			<Tabs.Trigger value="shifts">Shifts this week</Tabs.Trigger>
			<Tabs.Trigger value="payroll" disabled>Payroll</Tabs.Trigger>
			<Tabs.Trigger value="x">X</Tabs.Trigger>
		</Tabs.List>
		<Tabs.Content value="overview">Overview content</Tabs.Content>
		<Tabs.Content value="shifts">Shifts content</Tabs.Content>
		<Tabs.Content value="x">X content</Tabs.Content>
	</Tabs.Root>

	<Tabs.Root value="venue" orientation="vertical">
		<Tabs.List>
			<Tabs.Trigger value="venue">Venue</Tabs.Trigger>
			<Tabs.Trigger value="staff">Staff</Tabs.Trigger>
			<Tabs.Trigger value="billing">Billing</Tabs.Trigger>
		</Tabs.List>
		<Tabs.Content value="venue">Venue</Tabs.Content>
		<Tabs.Content value="staff">Staff</Tabs.Content>
		<Tabs.Content value="billing">Billing</Tabs.Content>
	</Tabs.Root>

	<Accordion.Root type="single" value="a">
		<Accordion.Item value="a">
			<Accordion.Trigger>Opening hours</Accordion.Trigger>
			<Accordion.Content>Tue–Sat 17:00–00:30. Closed Sunday and Monday. Private events by arrangement.</Accordion.Content>
		</Accordion.Item>
		<Accordion.Item value="b">
			<Accordion.Trigger>Catering</Accordion.Trigger>
			<Accordion.Content>Mobile bar for 20–400 guests across the Zürichsee region. Menus tailored per event.</Accordion.Content>
		</Accordion.Item>
	</Accordion.Root>

	<div style="display:grid; gap:12px">
		<div style="display:flex; gap:8px">
			<button id="p-rand" onclick={() => (progress = Math.round(Math.random() * 100))}>Random progress</button>
			<button id="p-ind" onclick={() => (indeterminate = !indeterminate)}>Toggle indeterminate</button>
		</div>
		<Progress value={indeterminate ? null : progress} label="Roster filled" showValue />
		<Spinner label="Loading" />
		<Skeleton width={200} animation="wave" />
	</div>

	<div style="display:grid; gap:12px">
		<Alert tone="info" title="Present at load">Should not animate on page load.</Alert>
		<button id="alert" onclick={() => (showAlert = !showAlert)}>Toggle dynamic alert</button>
		{#if showAlert}
			<Alert tone="danger" title="Export failed" onclose={() => (showAlert = false)}>Try again in a moment.</Alert>
		{/if}
	</div>

	<div style="display:flex; gap:12px; align-items:center">
		<Avatar name="Kevin L" src={avatarSrc} size={48} />
		<Avatar name="Broken Img" src="/does-not-exist.png" size={48} />
		<button id="avatar" onclick={() => (avatarSrc = `https://picsum.photos/seed/${Math.random()}/96`)}>Load avatar</button>
	</div>
</main>

<Toaster {position} />
