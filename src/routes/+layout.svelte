<script lang="ts">
	import '$lib/styles/tokens.css';
	import '$lib/styles/base.css';
	import favicon from '$lib/assets/favicon.svg';
	import { onMount } from 'svelte';
	import { Toaster } from '$lib/components/Toaster/index.js';
	import { theme } from './_demo/theme.svelte.js';
	import { toasterSettings } from './_demo/toaster.svelte.js';

	let { children } = $props();

	onMount(() => theme.sync());
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}

<Toaster position={toasterSettings.position} />
