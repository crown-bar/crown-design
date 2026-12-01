<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { Month } from 'bits-ui';
	import type { DateValue } from '@internationalized/date';

	interface Props {
		months: Month<DateValue>[];
		children: Snippet;
	}

	let { months, children }: Props = $props();

	const first = $derived(months[0]?.value);
	const key = $derived(first ? `${first.year}-${first.month}` : '');

	// Direction of the last month change. Stays undefined until the first change
	// after mount, so the grid never animates on initial render / popover open.
	let direction = $state<'next' | 'prev' | undefined>();
	let lastIndex: number | undefined;

	$effect.pre(() => {
		if (!first) return;
		const index = first.year * 12 + first.month;
		if (lastIndex !== undefined && index !== lastIndex) {
			direction = index > lastIndex ? 'next' : 'prev';
		}
		lastIndex = index;
	});
</script>

<!-- Re-keyed per visible month so the new dates mount fresh and play a short
     directional slide; the old grid is swapped out instantly (no overlap, no
     height animation). -->
{#key key}
	<div class="calendar-months" data-direction={direction}>
		{@render children()}
	</div>
{/key}

<style>
	.calendar-months {
		display: flex;
		gap: var(--space-6);

		/* Only the dates move — weekday labels stay put. */
		&[data-direction] :global(.calendar-grid tbody) {
			animation: calendar-month-in var(--duration-normal) var(--ease-out);
		}

		&[data-direction='next'] {
			--calendar-month-shift: var(--motion-shift-md);
		}

		&[data-direction='prev'] {
			--calendar-month-shift: calc(-1 * var(--motion-shift-md));
		}
	}

	@keyframes calendar-month-in {
		from {
			opacity: 0;
			translate: var(--calendar-month-shift) 0;
		}
	}
</style>
