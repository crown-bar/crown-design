<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { Snippet } from 'svelte';
	import * as Sheet from '../Sheet/index.js';
	import { labels } from '../../labels.js';
	import { setAppShellContext } from './context.js';

	interface Props extends HTMLAttributes<HTMLDivElement> {
		/** Navigation — usually an `AppShell.Nav`. Rendered in the sidebar, and in a sheet on phones. */
		sidebar: Snippet;
		/** App name or logo, top of the sidebar and in the phone top bar. */
		brand?: Snippet;
		/** Right-hand side of the top bar: user menu, actions. */
		header?: Snippet;
		/** Bottom of the sidebar: account, settings, version. */
		sidebarFooter?: Snippet;
		/** Accessible name of the phone menu button. */
		menuLabel?: string;
		/** Accessible name of the phone navigation sheet. */
		navLabel?: string;
		/** Text of the skip link (first Tab stop). */
		skipLabel?: string;
	}

	let {
		sidebar,
		brand,
		header,
		sidebarFooter,
		menuLabel = labels.openMenu,
		navLabel = labels.navigation,
		skipLabel = labels.skipToContent,
		class: className = '',
		children,
		...rest
	}: Props = $props();

	let navOpen = $state(false);

	setAppShellContext({
		closeNav: () => (navOpen = false)
	});
</script>

<div class="app-shell{className ? ' ' + className : ''}" {...rest}>
	<a class="app-shell-skip" href="#app-shell-main">{skipLabel}</a>

	<aside class="app-shell-sidebar">
		{#if brand}
			<div class="app-shell-brand">{@render brand()}</div>
		{/if}
		<div class="app-shell-sidebar-body">{@render sidebar()}</div>
		{#if sidebarFooter}
			<div class="app-shell-sidebar-footer">{@render sidebarFooter()}</div>
		{/if}
	</aside>

	<header class="app-shell-header">
		<Sheet.Root bind:open={navOpen}>
			<Sheet.Trigger class="app-shell-menu" aria-label={menuLabel}>
				<svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
					<path d="M2.5 4.5H13.5M2.5 8H13.5M2.5 11.5H13.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
				</svg>
			</Sheet.Trigger>
			<Sheet.Content side="left" size="min(var(--sidebar-width), 85vw)" aria-label={navLabel}>
				{#if brand}
					<div class="app-shell-brand app-shell-brand--sheet">{@render brand()}</div>
				{/if}
				{@render sidebar()}
				{#if sidebarFooter}
					<div class="app-shell-sidebar-footer">{@render sidebarFooter()}</div>
				{/if}
			</Sheet.Content>
		</Sheet.Root>
		{#if brand}
			<div class="app-shell-header-brand">{@render brand()}</div>
		{/if}
		{#if header}
			<div class="app-shell-header-actions">{@render header()}</div>
		{/if}
	</header>

	<main id="app-shell-main" class="app-shell-main" tabindex="-1">
		{@render children?.()}
	</main>
</div>

<style>
	.app-shell {
		display: grid;
		grid-template-columns: var(--sidebar-width) minmax(0, 1fr);
		grid-template-rows: auto 1fr;
		grid-template-areas:
			'sidebar header'
			'sidebar main';
		min-height: 100dvh;
		background: var(--surface-page);
	}

	.app-shell-sidebar {
		grid-area: sidebar;
		position: sticky;
		top: 0;
		display: flex;
		flex-direction: column;
		height: 100dvh;

		background: var(--surface-card);
		border-right: var(--border-hairline) solid var(--border-subtle);
	}

	.app-shell-brand {
		display: flex;
		align-items: center;
		flex: none;
		height: var(--header-height);
		padding: 0 var(--space-5);
	}

	/* Inside the sheet, the sheet's own padding already frames it. */
	.app-shell-brand--sheet {
		height: auto;
		padding: 0 0 var(--space-6);
	}

	.app-shell-sidebar-body {
		flex: 1;
		min-height: 0;
		overflow-y: auto;
		padding: var(--space-2) var(--space-3);
	}

	.app-shell-sidebar-footer {
		flex: none;
		padding: var(--space-3);
		border-top: var(--border-hairline) solid var(--border-subtle);
	}

	.app-shell-header {
		grid-area: header;
		position: sticky;
		top: 0;
		z-index: var(--z-sticky);
		display: flex;
		align-items: center;
		gap: var(--space-3);
		/* Clears the notch / status bar when the app sets viewport-fit=cover. */
		height: calc(var(--header-height) + env(safe-area-inset-top));
		padding: env(safe-area-inset-top) var(--space-6) 0;

		background: var(--surface-page);
		border-bottom: var(--border-hairline) solid var(--border-subtle);
	}

	.app-shell-header-brand {
		display: none;
	}

	.app-shell-header-actions {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		margin-left: auto;
	}

	:global(.app-shell-menu) {
		display: none;
		align-items: center;
		justify-content: center;
		width: var(--touch-target);
		height: var(--touch-target);
		margin-left: calc(var(--space-3) * -1);

		background: transparent;
		border: none;
		border-radius: var(--radius-sm);
		color: var(--text-primary);
		cursor: pointer;

		&:hover {
			background: var(--surface-hover);
		}

		&:focus-visible {
			outline: var(--border-thick) solid var(--focus-ring);
			outline-offset: -2px;
		}

		& svg {
			width: 20px;
			height: 20px;
		}
	}

	/* Hidden until it receives keyboard focus, then pinned top-left above everything. */
	.app-shell-skip {
		position: fixed;
		top: var(--space-2);
		left: var(--space-2);
		z-index: var(--z-toast);
		padding: var(--space-2) var(--space-4);

		background: var(--surface-inverse);
		border-radius: var(--radius-sm);
		color: var(--text-inverse);
		font-family: var(--font-sans);
		font-size: var(--size-sm);
		font-weight: var(--weight-medium);
		text-decoration: none;

		translate: 0 calc(-100% - var(--space-4));

		&:focus-visible {
			translate: 0 0;
			outline: var(--border-thick) solid var(--focus-ring);
			outline-offset: 2px;
		}
	}

	.app-shell-main {
		grid-area: main;
		outline: none;
		min-width: 0;
		padding: var(--space-8) var(--space-6);
	}

	/* Tablet and phone: the sidebar becomes a sheet behind a menu button. */
	@media (max-width: 959px) {
		.app-shell {
			grid-template-columns: minmax(0, 1fr);
			grid-template-areas:
				'header'
				'main';
		}

		.app-shell-sidebar {
			display: none;
		}

		.app-shell-header {
			padding-right: max(var(--space-4), env(safe-area-inset-right));
			padding-left: max(var(--space-4), env(safe-area-inset-left));
		}

		.app-shell-header-brand {
			display: flex;
			align-items: center;
		}

		:global(.app-shell-menu) {
			display: inline-flex;
		}

		/* Landscape phones: keep content out of the notch; bottom clears the home indicator. */
		.app-shell-main {
			padding: var(--space-6) max(var(--space-4), env(safe-area-inset-right))
				calc(var(--space-6) + env(safe-area-inset-bottom)) max(var(--space-4), env(safe-area-inset-left));
		}
	}
</style>
