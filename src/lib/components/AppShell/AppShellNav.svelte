<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { labels } from '../../labels.js';

	let {
		'aria-label': ariaLabel = labels.navigation,
		class: className = '',
		children,
		...rest
	}: HTMLAttributes<HTMLElement> = $props();
</script>

<nav class="app-shell-nav{className ? ' ' + className : ''}" aria-label={ariaLabel} {...rest}>
	{@render children?.()}
</nav>

<style>
	.app-shell-nav {
		display: flex;
		flex-direction: column;
		gap: var(--space-5);
	}
</style>
