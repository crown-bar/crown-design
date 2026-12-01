<script lang="ts">
	import type { HTMLAnchorAttributes } from 'svelte/elements';
	import type { Snippet } from 'svelte';
	import { getAppShellContext } from './context.js';

	interface Props extends HTMLAnchorAttributes {
		href: string;
		/** The current page. Sets aria-current="page". */
		active?: boolean;
		/** 16px line icon. */
		icon?: Snippet;
		/** Trailing count or Badge. */
		trailing?: Snippet;
	}

	let {
		href,
		active = false,
		icon,
		trailing,
		class: className = '',
		children,
		onclick,
		...rest
	}: Props = $props();

	const shell = getAppShellContext();
</script>

<li>
	<a
		{href}
		class="app-shell-nav-item{className ? ' ' + className : ''}"
		aria-current={active ? 'page' : undefined}
		onclick={(e) => {
			shell?.closeNav();
			onclick?.(e);
		}}
		{...rest}
	>
		{#if icon}
			<span class="app-shell-nav-icon" aria-hidden="true">{@render icon()}</span>
		{/if}
		<span class="app-shell-nav-label">{@render children?.()}</span>
		{#if trailing}
			<span class="app-shell-nav-trailing">{@render trailing()}</span>
		{/if}
	</a>
</li>

<style>
	.app-shell-nav-item {
		display: flex;
		align-items: center;
		gap: var(--space-3);
		height: var(--control-height-md);
		padding: 0 var(--space-3);

		border-radius: var(--radius-sm);
		font-family: var(--font-sans);
		font-size: var(--size-sm);
		font-weight: var(--weight-medium);
		color: var(--text-secondary);
		text-decoration: none;

		transition:
			background-color var(--duration-fast) var(--ease-standard),
			color var(--duration-fast) var(--ease-standard);

		&:hover {
			background: var(--surface-hover);
			color: var(--text-primary);
		}

		&:focus-visible {
			outline: var(--border-thick) solid var(--focus-ring);
			outline-offset: -2px;
		}

		/* Current page: ink and a filled tint — no side stripe. */
		&[aria-current='page'] {
			background: var(--surface-active);
			color: var(--text-primary);
			font-weight: var(--weight-semibold);
		}
	}

	.app-shell-nav-icon {
		display: inline-flex;
		flex: none;
		width: 16px;
		height: 16px;

		& :global(svg) {
			width: 100%;
			height: 100%;
		}
	}

	.app-shell-nav-label {
		flex: 1;
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.app-shell-nav-trailing {
		flex: none;
		font-size: var(--size-xs);
		font-variant-numeric: tabular-nums;
		color: var(--text-secondary);
	}

	/* Phones: 44px rows. */
	@media (pointer: coarse) {
		.app-shell-nav-item {
			height: var(--touch-target);
		}
	}
</style>
