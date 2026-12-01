<script lang="ts">
	import * as AppShell from '$lib/components/AppShell/index.js';
	import Icon from './Icon.svelte';
</script>

<AppShell.NavGroup>
	<AppShell.NavItem href="/">
		{#snippet icon()}<Icon name="back" />{/snippet}
		Design System
	</AppShell.NavItem>
</AppShell.NavGroup>
