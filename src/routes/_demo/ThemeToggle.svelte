<script lang="ts">
	import * as Tooltip from '$lib/components/Tooltip/index.js';
	import Icon from './Icon.svelte';
	import { theme } from './theme.svelte.js';

	const dark = $derived(theme.current === 'dark');
</script>

<Tooltip.Root>
	<Tooltip.Trigger>
		{#snippet child({ props })}
			<button
				{...props}
				type="button"
				class="theme-toggle"
				aria-label="Dunkles Design"
				aria-pressed={dark}
				onclick={() => theme.toggle()}
			>
				<Icon name={dark ? 'moon' : 'sun'} size={18} />
			</button>
		{/snippet}
	</Tooltip.Trigger>
	<Tooltip.Content>{dark ? 'Helles Design' : 'Dunkles Design'}</Tooltip.Content>
</Tooltip.Root>

<style>
	.theme-toggle {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: var(--control-height-md);
		height: var(--control-height-md);
		padding: 0;

		background: transparent;
		border: var(--border-hairline) solid var(--border-default);
		border-radius: var(--radius-sm);
		color: var(--text-primary);
		cursor: pointer;

		transition: background-color var(--duration-fast) var(--ease-standard);

		&:focus-visible {
			outline: var(--border-thick) solid var(--focus-ring);
			outline-offset: 2px;
		}
	}

	@media (hover: hover) {
		.theme-toggle:hover {
			background: var(--surface-hover);
		}
	}

	@media (pointer: coarse) {
		.theme-toggle {
			width: var(--touch-target);
			height: var(--touch-target);
		}
	}
</style>
