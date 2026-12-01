<script lang="ts">
	import { goto } from '$app/navigation';
	import Avatar from '$lib/components/Avatar/Avatar.svelte';
	import * as Menu from '$lib/components/Menu/index.js';
	import { toast } from '$lib/components/Toaster/index.js';

	let { name, role }: { name: string; role: string } = $props();
</script>

<Menu.Root>
	<Menu.Trigger>
		{#snippet child({ props })}
			<button {...props} class="user-trigger" aria-label="Konto: {name}">
				<Avatar {name} size={32} shape="circle" />
			</button>
		{/snippet}
	</Menu.Trigger>
	<Menu.Content align="end">
		<Menu.Group>
			<Menu.GroupHeading>{name} · {role}</Menu.GroupHeading>
			<Menu.Item onSelect={() => toast('Das Profil gibt es in der Demo nicht.')}>Profil</Menu.Item>
			<Menu.Item onSelect={() => goto('/')}>Zum Design System</Menu.Item>
		</Menu.Group>
		<Menu.Separator />
		<Menu.Item onSelect={() => toast('Abgemeldet — nicht wirklich, das ist eine Demo.')}>Abmelden</Menu.Item>
	</Menu.Content>
</Menu.Root>

<style>
	.user-trigger {
		position: relative;
		display: inline-flex;
		padding: 0;
		background: none;
		border: none;
		border-radius: var(--radius-pill);
		cursor: pointer;

		&:focus-visible {
			outline: var(--border-thick) solid var(--focus-ring);
			outline-offset: 2px;
		}
	}

	@media (pointer: coarse) {
		.user-trigger::after {
			content: '';
			position: absolute;
			top: 50%;
			left: 50%;
			width: var(--touch-target);
			height: var(--touch-target);
			translate: -50% -50%;
		}
	}
</style>
