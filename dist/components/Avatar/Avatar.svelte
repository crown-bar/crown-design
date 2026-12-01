<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';

	type Shape = 'rounded' | 'circle';

	interface Props extends HTMLAttributes<HTMLSpanElement> {
		name?: string;
		src?: string;
		size?: number;
		shape?: Shape;
	}

	let { name = '', src, size = 36, shape = 'rounded', class: className = '', ...rest }: Props =
		$props();

	const initials = $derived(
		name
			.split(' ')
			.filter(Boolean)
			.slice(0, 2)
			.map((p) => p[0])
			.join('')
			.toUpperCase() || '?'
	);

	const fontSize = $derived(Math.round(size * 0.4));

	// Fade the photo in once it has decoded instead of letting it pop/paint in
	// strips. Images already loaded at mount (cache, SSR) show without a fade;
	// a broken src falls back to initials.
	let img = $state<HTMLImageElement | null>(null);
	let pending = $state(false);
	let failed = $state(false);

	$effect.pre(() => {
		void src;
		failed = false;
	});

	$effect(() => {
		void src;
		if (!img) return;
		if (img.complete) {
			pending = false;
			if (img.naturalWidth === 0) failed = true;
		} else {
			pending = true;
		}
	});
</script>

<span
	class="avatar avatar--{shape}{className ? ' ' + className : ''}"
	style:width="{size}px"
	style:height="{size}px"
	style:font-size="{fontSize}px"
	{...rest}
>
	{#if src && !failed}
		<img
			bind:this={img}
			{src}
			alt={name}
			class="avatar-img"
			data-pending={pending ? true : undefined}
			onload={() => (pending = false)}
			onerror={() => (failed = true)}
		/>
	{:else}
		{initials}
	{/if}
</span>

<style>
	.avatar {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
		flex: none;
		user-select: none;

		background: var(--surface-inverse);
		color: var(--text-inverse);
		font-family: var(--font-sans);
		font-weight: var(--weight-semibold);
		letter-spacing: 0.02em;
	}

	.avatar--rounded {
		border-radius: var(--radius-sm);
	}

	.avatar--circle {
		border-radius: 50%;
	}

	.avatar-img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
		transition: opacity var(--duration-normal) var(--ease-out);
	}

	.avatar-img[data-pending] {
		opacity: 0;
	}
</style>
