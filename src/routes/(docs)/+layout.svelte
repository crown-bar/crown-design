<script lang="ts">
	import AppFrame from '../_demo/AppFrame.svelte';
	import { docsNav } from '../_demo/nav.js';
	import { version } from '../../../package.json';

	let { children } = $props();
</script>

<AppFrame nav={docsNav} product="Design" home="/">
	{#snippet sidebarFooter()}
		<p class="docs-footer">
			<span>@crown/design</span>
			<span class="docs-footer-version">v{version}</span>
		</p>
	{/snippet}

	{@render children()}
</AppFrame>

<style>
	.docs-footer {
		display: flex;
		justify-content: space-between;
		gap: var(--space-2);
		margin: 0;
		padding: var(--space-1) var(--space-3);
		font-family: var(--font-mono);
		font-size: var(--size-2xs);
		color: var(--text-secondary);
	}
</style>
