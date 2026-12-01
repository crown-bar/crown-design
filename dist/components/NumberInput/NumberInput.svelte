<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { untrack } from 'svelte';
	import { labels } from '../../labels.js';

	/** Why the typed text was not accepted. The bound `value` is left unchanged. */
	export type NumberInputIssue = 'unreadable' | 'below-min' | 'above-max';

	type Size = 'sm' | 'md' | 'lg';

	interface Props
		extends Omit<HTMLInputAttributes, 'size' | 'value' | 'type' | 'min' | 'max' | 'step'> {
		/** Bound value. `null` when the field is empty. */
		value?: number | null;
		onValueChange?: (value: number | null) => void;
		/** Shows a currency code before the amount and defaults to 2 decimals. */
		currency?: string;
		/** Unit after the number, e.g. `h`, `%`, `Pers.` */
		unit?: string;
		/** Fixed decimal places. Defaults to 2 with `currency`, otherwise as typed (max 4). */
		decimals?: number;
		min?: number;
		max?: number;
		/** Arrow-key increment (Shift × 10). */
		step?: number;
		/** Number formatting locale. */
		locale?: string;
		size?: Size;
		invalid?: boolean;
		radius?: string;
		/** Bound: set while the typed text can't be accepted (unreadable or out of range). */
		issue?: NumberInputIssue | null;
		/** Show the built-in message for `issue` under the field. Turn off to render your own via FormField. */
		showIssue?: boolean;
		/** Message for each issue. */
		issueText?: (issue: NumberInputIssue, bounds: { min?: string; max?: string }) => string;
		'aria-describedby'?: string;
	}

	let {
		value = $bindable(null),
		onValueChange,
		currency,
		unit,
		decimals,
		min,
		max,
		step = 1,
		locale = 'de-CH',
		size = 'md',
		invalid = false,
		radius,
		issue = $bindable(null),
		showIssue = true,
		issueText = (i, b) =>
			i === 'unreadable'
				? labels.numberUnreadable
				: i === 'below-min'
					? labels.numberBelowMin(b.min ?? '')
					: labels.numberAboveMax(b.max ?? ''),
		'aria-describedby': ariaDescribedby,
		disabled,
		placeholder,
		class: className = '',
		onblur,
		onfocus,
		onkeydown,
		...rest
	}: Props = $props();

	const fixed = $derived(decimals ?? (currency ? 2 : undefined));

	const formatter = $derived(
		new Intl.NumberFormat(locale, {
			minimumFractionDigits: fixed ?? 0,
			maximumFractionDigits: fixed ?? 4
		})
	);

	function format(n: number | null): string {
		return n === null || Number.isNaN(n) ? '' : formatter.format(n);
	}

	/**
	 * Reads Swiss, German and English notation:
	 * 1'250.50 · 1’250,50 · 1 250.50 · 1.250,50 · 1,250.50 · 1250,5 · -12
	 * With both separators, the last one is the decimal mark. A lone comma is a
	 * decimal mark (de-CH groups with ’, never with a comma). A separator that
	 * repeats (1.250.000) is grouping.
	 */
	function parse(raw: string): number | null {
		let t = raw.trim().replace(/[\s'’‘_]/g, '').replace(/^−/, '-');
		if (t === '' || t === '-') return null;
		const lastDot = t.lastIndexOf('.');
		const lastComma = t.lastIndexOf(',');
		let decimal: string | null = null;
		let group: string | null = null;
		if (lastDot !== -1 && lastComma !== -1) {
			decimal = lastDot > lastComma ? '.' : ',';
			group = decimal === '.' ? ',' : '.';
		} else if (lastComma !== -1) {
			if (t.split(',').length > 2) group = ',';
			else decimal = ',';
		} else if (lastDot !== -1) {
			if (t.split('.').length > 2) group = '.';
			else decimal = '.';
		}
		const [intPart, fracPart, extra] = decimal ? t.split(decimal) : [t];
		if (extra !== undefined) return NaN;
		// Grouping must be real thousands groups (1.250.000), not 12.5.3.
		if (group && intPart.includes(group) && !new RegExp(`^-?\\d{1,3}(\\${group}\\d{3})+$`).test(intPart))
			return NaN;
		t = (group ? intPart.split(group).join('') : intPart) + (fracPart !== undefined ? '.' + fracPart : '');
		if (!/^-?(\d+\.?\d*|\.\d+)$/.test(t)) return NaN;
		const n = Number(t);
		return Number.isFinite(n) ? n : NaN;
	}

	function round(n: number): number {
		return fixed !== undefined ? Number(n.toFixed(fixed)) : n;
	}

	function clamp(n: number): number {
		if (min !== undefined && n < min) n = min;
		if (max !== undefined && n > max) n = max;
		return round(n);
	}

	let focused = $state(false);
	let text = $state('');
	const unparseable = $derived(issue !== null);
	const uid = $props.id();
	const issueId = `number-input-${uid}-issue`;
	const prefixId = `number-input-${uid}-prefix`;
	const suffixId = `number-input-${uid}-suffix`;
	const describedBy = $derived(
		[ariaDescribedby, currency ? prefixId : null, unit ? suffixId : null, issue && showIssue ? issueId : null]
			.filter(Boolean)
			.join(' ') || undefined
	);
	const bounds = $derived({
		min: min !== undefined ? formatter.format(min) : undefined,
		max: max !== undefined ? formatter.format(max) : undefined
	});

	// Reflect changes to `value` (from outside or from commit) while the user
	// isn't typing. Only `value` is tracked: re-running on blur would wipe text
	// that was just flagged as an issue.
	$effect(() => {
		const v = value;
		untrack(() => {
			if (focused) return;
			text = format(v);
			issue = null;
		});
	});

	function commit() {
		const n = parse(text);
		// Never change money behind someone's back: unreadable or out-of-range text
		// stays in the field, flagged, and the bound value keeps its last good state.
		if (n !== null && Number.isNaN(n)) {
			issue = 'unreadable';
			return;
		}
		if (n !== null && min !== undefined && n < min) {
			issue = 'below-min';
			return;
		}
		if (n !== null && max !== undefined && n > max) {
			issue = 'above-max';
			return;
		}
		issue = null;
		const next = n === null ? null : round(n);
		if (next !== value) {
			value = next;
			onValueChange?.(next);
		}
		text = format(next);
	}

	function nudge(dir: 1 | -1, big: boolean) {
		const base = parse(text);
		const current = base === null || Number.isNaN(base) ? (value ?? min ?? 0) : base;
		const next = clamp(current + dir * step * (big ? 10 : 1));
		value = next;
		onValueChange?.(next);
		text = format(next);
		issue = null;
	}
</script>

<div class="number-input-root{className ? ' ' + className : ''}">
<div
	class="number-input number-input--{size}"
	style:--number-input-radius={radius}
	data-invalid={invalid || unparseable ? true : undefined}
	data-disabled={disabled ? true : undefined}
>
	{#if currency}
		<!-- Read as part of the description, so a screen reader hears «28.50, CHF». -->
		<span id={prefixId} class="number-input-affix">{currency}</span>
	{/if}
	<input
		class="number-input-field"
		type="text"
		inputmode={fixed === 0 ? 'numeric' : 'decimal'}
		autocomplete="off"
		{disabled}
		{placeholder}
		aria-invalid={invalid || unparseable || undefined}
		aria-describedby={describedBy}
		bind:value={text}
		onfocus={(e) => {
			focused = true;
			onfocus?.(e);
		}}
		onblur={(e) => {
			focused = false;
			commit();
			onblur?.(e);
		}}
		onkeydown={(e) => {
			if (e.key === 'Enter') commit();
			else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
				e.preventDefault();
				nudge(e.key === 'ArrowUp' ? 1 : -1, e.shiftKey);
			}
			onkeydown?.(e);
		}}
		{...rest}
	/>
	{#if unit}
		<span id={suffixId} class="number-input-affix">{unit}</span>
	{/if}
</div>
	<p id={issueId} class="number-input-issue" aria-live="polite">
		{#if issue && showIssue}{issueText(issue, bounds)}{/if}
	</p>
</div>

<style>
	.number-input-root {
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
		width: 100%;
	}

	/* Same voice as FormField's error; kept in the tree (empty) so the live region is announced. */
	.number-input-issue {
		margin: 0;
		font-family: var(--font-sans);
		font-size: var(--size-xs);
		line-height: var(--leading-snug);
		color: var(--status-danger-fg);

		&:empty {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip-path: inset(50%);
		}
	}

	.number-input {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		width: 100%;

		background: var(--surface-card);
		border: var(--border-hairline) solid var(--border-control);
		border-radius: var(--number-input-radius, var(--radius-sm));
		padding: 0 var(--space-3);
		transition: border-color var(--duration-fast) var(--ease-standard);

		&:hover:not([data-disabled]) {
			border-color: var(--border-control-hover);
		}

		&:has(:focus-visible) {
			border-color: var(--border-control-hover);
			outline: var(--border-thick) solid var(--focus-ring);
			outline-offset: 1px;
		}

		&[data-invalid] {
			border-color: var(--status-danger-fg);
		}

		&[data-invalid]:has(:focus-visible) {
			outline-color: var(--status-danger-fg);
		}

		&[data-disabled] {
			background: var(--surface-sunken);
			border-color: var(--border-subtle);
		}
	}

	.number-input--sm {
		height: var(--control-height-sm);
	}

	.number-input--md {
		height: var(--control-height-md);
	}

	.number-input--lg {
		height: var(--control-height-lg);
	}

	/* Amounts line up digit-for-digit down a column of fields. */
	.number-input-field {
		flex: 1;
		min-width: 0;
		/* Ignore the native input's intrinsic ~20ch width so the field can shrink inside grids. */
		width: 0;
		height: 100%;

		background: transparent;
		border: none;
		outline: none;
		padding: 0;

		font-family: var(--font-sans);
		font-size: var(--size-sm);
		font-variant-numeric: tabular-nums;
		text-align: right;
		color: var(--text-primary);

		&::placeholder {
			color: var(--text-tertiary);
		}

		&:disabled {
			color: var(--text-disabled);
			cursor: not-allowed;
		}
	}

	.number-input-affix {
		flex: none;
		font-family: var(--font-sans);
		font-size: var(--size-xs);
		font-weight: var(--weight-medium);
		color: var(--text-secondary);
	}

	[data-disabled] .number-input-affix {
		color: var(--text-disabled);
	}

	/* iOS Safari zooms the page when focusing text entry under 16px */
	@media (pointer: coarse) {
		.number-input-field {
			font-size: var(--size-md);
		}
	}
</style>
