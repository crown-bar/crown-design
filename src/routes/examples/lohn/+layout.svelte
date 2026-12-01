<script lang="ts">
	import AppFrame from '../../_demo/AppFrame.svelte';
	import UserMenu from '../../_demo/UserMenu.svelte';
	import BackToDocs from '../../_demo/BackToDocs.svelte';
	import type { NavSection } from '../../_demo/nav.js';
	import { lohn } from './_store.svelte.js';

	let { children } = $props();

	const nav: NavSection[] = [
		{
			items: [
				{ href: '/examples/lohn', label: 'Übersicht', icon: 'home' },
				{ href: '/examples/lohn/lohnlauf', label: 'Lohnlauf', icon: 'wallet' },
				{ href: '/examples/lohn/mitarbeitende', label: 'Mitarbeitende', icon: 'users' }
			]
		}
	];
</script>

<svelte:head>
	<title>Crown Lohn</title>
</svelte:head>

<AppFrame
	{nav}
	product="Lohn"
	home="/examples/lohn"
	counts={{ '/examples/lohn/lohnlauf': lohn.open || undefined, '/examples/lohn/mitarbeitende': lohn.staff.filter((p) => p.active).length }}
>
	{#snippet actions()}<UserMenu name="Luca Steiner" role="Leitung" />{/snippet}
	{#snippet sidebarFooter()}<BackToDocs />{/snippet}

	{@render children()}
</AppFrame>
