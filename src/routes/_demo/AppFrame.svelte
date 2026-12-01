<script lang="ts">
	import type { Snippet } from 'svelte';
	import { page } from '$app/state';
	import * as AppShell from '$lib/components/AppShell/index.js';
	import Icon from './Icon.svelte';
	import ThemeToggle from './ThemeToggle.svelte';
	import type { NavSection } from './nav.js';

	interface Props {
		nav: NavSection[];
		/** Wordmark: «Crown» + this line. */
		product: string;
		/** Where the wordmark links to. */
		home: string;
		/** Extra header actions, left of the theme toggle. */
		actions?: Snippet;
		sidebarFooter?: Snippet;
		/** Live counts next to nav items, keyed by href. */
		counts?: Record<string, string | number | undefined>;
		children: Snippet;
	}

	let { nav, product, home, actions, sidebarFooter, counts = {}, children }: Props = $props();

	// The most specific link that contains the current path wins, so detail
	// pages (/examples/events/123) keep their section highlighted.
	const active = $derived.by(() => {
		const path = page.url.pathname.replace(/\/$/, '') || '/';
		let best = '';
		for (const section of nav) {
			for (const { href } of section.items) {
				const hit = path === href || path.startsWith(href === '/' ? '/' : href + '/');
				if (hit && href.length > best.length) best = href;
			}
		}
		return best;
	});
</script>

<AppShell.Root {sidebarFooter}>
	{#snippet brand()}
		<a class="frame-brand" href={home}>
			<span class="frame-brand-mark">Crown</span>
			<span class="frame-brand-product">{product}</span>
		</a>
	{/snippet}

	{#snippet header()}
		{@render actions?.()}
		<ThemeToggle />
	{/snippet}

	{#snippet sidebar()}
		<AppShell.Nav>
			{#each nav as section, i (section.label ?? i)}
				<AppShell.NavGroup label={section.label}>
					{#each section.items as item (item.href)}
						<AppShell.NavItem href={item.href} active={active === item.href}>
							{#snippet icon()}
								{#if item.icon}<Icon name={item.icon} />{/if}
							{/snippet}
							{#snippet trailing()}
								{#if counts[item.href] !== undefined}{counts[item.href]}{/if}
							{/snippet}
							{item.label}
						</AppShell.NavItem>
					{/each}
				</AppShell.NavGroup>
			{/each}
		</AppShell.Nav>
	{/snippet}

	{@render children()}
</AppShell.Root>

<style>
	.frame-brand {
		display: inline-flex;
		align-items: baseline;
		gap: var(--space-2);
		color: var(--text-primary);
		text-decoration: none;
		border-radius: var(--radius-xs);

		&:focus-visible {
			outline: var(--border-thick) solid var(--focus-ring);
			outline-offset: 4px;
		}
	}

	.frame-brand-mark {
		font-family: var(--font-serif);
		font-weight: var(--weight-black);
		font-size: var(--size-xl);
		letter-spacing: var(--tracking-display);
		line-height: 1;
	}

	.frame-brand-product {
		font-family: var(--font-sans);
		font-size: var(--size-sm);
		font-weight: var(--weight-medium);
		color: var(--text-secondary);
	}
</style>
