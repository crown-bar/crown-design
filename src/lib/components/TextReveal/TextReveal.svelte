<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';

	type Tag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';

	interface Props extends HTMLAttributes<HTMLElement> {
		/** The text to reveal. Changing it replays the animation. */
		text: string;
		/** Element to render. Defaults to `h1`. */
		as?: Tag;
		/** Delay before the first character starts, e.g. `'100ms'`. */
		delay?: string;
		/** Upward travel per character. Defaults to `--motion-shift-lg` (16px). */
		shift?: string;
		/** Opacity fade length per character. Defaults to half of `--duration-slow` (160ms). */
		fadeDuration?: string;
		/** Upward move length per character. Defaults to `--duration-slow` (320ms). */
		moveDuration?: string;
		/** Set to false to render the text statically. */
		animate?: boolean;
	}

	let {
		text,
		as = 'h1',
		delay,
		shift,
		fadeDuration,
		moveDuration,
		animate = true,
		class: className = '',
		...rest
	}: Props = $props();

	// Split into words (kept unbreakable so lines never wrap mid-word) and
	// graphemes (so "ä", emoji and combining marks stay a single character).
	const segmenter =
		typeof Intl !== 'undefined' && 'Segmenter' in Intl
			? new Intl.Segmenter(undefined, { granularity: 'grapheme' })
			: null;

	function graphemes(word: string): string[] {
		return segmenter ? Array.from(segmenter.segment(word), (s) => s.segment) : Array.from(word);
	}

	type Part = { kind: 'space'; value: string } | { kind: 'word'; chars: { value: string; index: number }[] };

	const parsed = $derived.by(() => {
		let index = 0;
		const parts: Part[] = text
			.split(/(\s+)/)
			.filter(Boolean)
			.map((chunk) =>
				/^\s+$/.test(chunk)
					? { kind: 'space', value: chunk }
					: { kind: 'word', chars: graphemes(chunk).map((value) => ({ value, index: index++ })) }
			);
		return { parts, count: index };
	});

	let run = $state(0);

	/** Restart the animation without changing the text. */
	export function replay() {
		run++;
	}
</script>

<svelte:element
	this={as}
	class="text-reveal{className ? ' ' + className : ''}"
	data-animate={animate ? true : undefined}
	style:--text-reveal-steps={Math.max(parsed.count - 1, 1)}
	style:--text-reveal-delay={delay}
	style:--text-reveal-shift={shift}
	style:--text-reveal-fade={fadeDuration}
	style:--text-reveal-move={moveDuration}
	{...rest}
>
	<span class="text-reveal__label">{text}</span>
	{#key `${text}\u0000${run}`}
		<!-- Kept on one line: any whitespace between these tags would render as extra spaces. -->
		<span class="text-reveal__visual" aria-hidden="true">{#each parsed.parts as part, p (p)}{#if part.kind === 'space'}{part.value}{:else}<span class="text-reveal__word">{#each part.chars as char (char.index)}<span class="text-reveal__char" style:--text-reveal-i={char.index}>{char.value}</span>{/each}</span>{/if}{/each}</span>
	{/key}
</svelte:element>

<style>
	/* Timing: each character fades over --text-reveal-fade and moves over
	   --text-reveal-move (160ms / 320ms by default — the short fade lets each
	   character turn solid halfway through its rise). The stagger
	   spreads whatever is left of the 660ms budget after the longer of the two
	   evenly across the characters, so the whole title — first char start to
	   last char end — always takes 660ms (excluding `delay`), whatever its
	   length or fade/move split. */
	.text-reveal {
		--text-reveal-step: calc(
			(660ms - max(var(--text-reveal-fade, calc(var(--duration-slow) / 2)), var(--text-reveal-move, var(--duration-slow)))) /
				var(--text-reveal-steps)
		);
	}

	/* Screen readers get the intact string; the split copy is aria-hidden. */
	.text-reveal__label {
		position: absolute;
		width: 1px;
		height: 1px;
		margin: -1px;
		padding: 0;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
		border: 0;
	}

	.text-reveal__word {
		display: inline-block;
		white-space: nowrap;
	}

	/* inline-block so `translate` applies to each character. */
	.text-reveal__char {
		display: inline-block;
	}

	[data-animate] .text-reveal__char {
		--text-reveal-start: calc(var(--text-reveal-delay, 0ms) + var(--text-reveal-i) * var(--text-reveal-step));
		animation:
			text-reveal-fade var(--text-reveal-fade, calc(var(--duration-slow) / 2)) var(--ease-out) var(--text-reveal-start) both,
			text-reveal-move var(--text-reveal-move, var(--duration-slow)) var(--ease-out) var(--text-reveal-start) both;
	}

	@keyframes text-reveal-fade {
		from {
			opacity: 0;
		}
	}

	@keyframes text-reveal-move {
		from {
			translate: 0 var(--text-reveal-shift, var(--motion-shift-lg));
		}
	}

	/* Shift tokens already collapse to 0 under reduced motion, but a custom
	   `shift` would not — so drop the move entirely, and the stagger too, so the
	   title fades in as one piece. */
	@media (prefers-reduced-motion: reduce) {
		.text-reveal {
			--text-reveal-step: 0ms;
		}

		[data-animate] .text-reveal__char {
			animation: text-reveal-fade var(--duration-normal) var(--ease-out) var(--text-reveal-delay, 0ms) both;
		}
	}
</style>
