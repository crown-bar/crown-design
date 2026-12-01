<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';

	interface Props extends HTMLAttributes<HTMLDivElement> {
		/** Group heading, e.g. «Personal», «Events». Omit for an unlabelled group. */
		label?: string;
	}

	let { label, class: className = '', children, ...rest }: Props = $props();

	const uid = $props.id();
	const id = `app-shell-group-${uid}`;
</script>

<div
	class="app-shell-nav-group{className ? ' ' + className : ''}"
	role="group"
	aria-labelledby={label ? id : undefined}
	{...rest}
>
	{#if label}
		<p {id} class="app-shell-nav-group-label">{label}</p>
	{/if}
	<ul class="app-shell-nav-list">
		{@render children?.()}
	</ul>
</div>

<style>
	.app-shell-nav-group-label {
		margin: 0 0 var(--space-1);
		padding: 0 var(--space-3);

		font-family: var(--font-sans);
		font-size: var(--size-xs);
		font-weight: var(--weight-medium);
		color: var(--text-secondary);
	}

	.app-shell-nav-list {
		display: flex;
		flex-direction: column;
		gap: 2px;
		margin: 0;
		padding: 0;
		list-style: none;
	}
</style>
