<script lang="ts" module>
	/** Attributes FormField hands to its control. Spread them onto it. */
	export interface FormFieldControlProps {
		id: string;
		'aria-describedby': string | undefined;
		/** Points at the visible label — names composite controls (date pickers, groups) that a `for` can't reach. */
		'aria-labelledby': string;
		'aria-required': true | undefined;
		invalid: boolean;
	}
</script>

<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { Snippet } from 'svelte';
	import { Label } from '../Label/index.js';

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
		/** Visible label. Always give one; a placeholder is not a label. */
		label: string;
		/** Help text under the control: format, unit, why it's asked. */
		description?: string;
		/** Error message. Its presence marks the control invalid. Name the problem and the fix: «Betrag fehlt — in CHF, z. B. 1250.50». */
		error?: string;
		required?: boolean;
		disabled?: boolean;
		/** Put the label beside a Checkbox/Switch/Radio instead of above the control. */
		inline?: boolean;
		/** Several controls answering one question (a RadioGroup, a set of Checkboxes): renders a fieldset whose legend is the label. */
		group?: boolean;
		/** Control id. Generated when omitted. */
		id?: string;
		/** Render the control: spread the given props onto it, e.g. `<Input {...field} />`. */
		children: Snippet<[FormFieldControlProps]>;
	}

	let {
		label,
		description,
		error,
		required = false,
		disabled = false,
		inline = false,
		group = false,
		id,
		class: className = '',
		children,
		...rest
	}: Props = $props();

	// SSR-stable, so ids match between server render and hydration.
	const uid = $props.id();
	const controlId = $derived(id ?? `form-field-${uid}`);
	const labelId = $derived(`${controlId}-label`);
	const descriptionId = $derived(`${controlId}-description`);
	const errorId = $derived(`${controlId}-error`);

	const describedBy = $derived(
		[description ? descriptionId : null, error ? errorId : null].filter(Boolean).join(' ') ||
			undefined
	);

	const field = $derived<FormFieldControlProps>({
		id: controlId,
		'aria-describedby': describedBy,
		'aria-labelledby': labelId,
		'aria-required': required ? true : undefined,
		invalid: !!error
	});
</script>

<svelte:element
	this={group ? 'fieldset' : 'div'}
	class="form-field{inline ? ' form-field--inline' : ''}{group ? ' form-field--group' : ''}{className
		? ' ' + className
		: ''}"
	data-invalid={error ? true : undefined}
	aria-describedby={group ? describedBy : undefined}
	aria-invalid={group && error ? true : undefined}
	{...rest}
>
	{#if group}
		<legend id={labelId} class="form-field-legend" data-disabled={disabled ? true : undefined}>
			{label}
			{#if required}<span class="form-field-required" aria-hidden="true">*</span>{/if}
		</legend>
		{@render children(field)}
	{:else if inline}
		<div class="form-field-row">
			{@render children(field)}
			<Label id={labelId} for={controlId} {required} {disabled}>{label}</Label>
		</div>
	{:else}
		<Label id={labelId} for={controlId} {required} {disabled}>{label}</Label>
		{@render children(field)}
	{/if}

	{#if description}
		<p id={descriptionId} class="form-field-description">{description}</p>
	{/if}

	<!-- Always mounted so the live region exists before the first error arrives;
	     screen readers then announce each new message. -->
	<p id={errorId} class="form-field-error" aria-live="polite">
		{#if error}
			<svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
				<circle cx="8" cy="8" r="6.25" stroke="currentColor" stroke-width="1.5" />
				<path d="M8 4.75V8.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
				<circle cx="8" cy="11" r="0.9" fill="currentColor" />
			</svg>
			<span>{error}</span>
		{/if}
	</p>
</svelte:element>

<style>
	.form-field {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
		min-width: 0;
	}

	fieldset.form-field {
		margin: 0;
		padding: 0;
		border: 0;
	}

	.form-field-legend {
		display: inline-flex;
		align-items: center;
		gap: 4px;
		margin-bottom: var(--space-2);
		padding: 0;
		/* Floated, the legend becomes an ordinary flex item instead of sitting on the fieldset border. */
		float: left;
		width: 100%;

		font-family: var(--font-sans);
		font-size: var(--size-sm);
		font-weight: var(--weight-medium);
		line-height: var(--leading-snug);
		color: var(--text-primary);

		&[data-disabled] {
			color: var(--text-disabled);
		}
	}

	.form-field-required {
		color: var(--status-danger-fg);
	}

	/* Inline: a two-column grid, so help and error text start exactly under the
	   label whatever the control's width (18px checkbox, 40px switch). */
	.form-field--inline {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr);
		column-gap: var(--space-3);
		row-gap: var(--space-2);
		align-items: center;
	}

	.form-field-row {
		display: contents;
	}

	.form-field--inline .form-field-description,
	.form-field--inline .form-field-error {
		grid-column: 2;
	}

	.form-field-description,
	.form-field-error {
		margin: 0;
		font-family: var(--font-sans);
		font-size: var(--size-xs);
		line-height: var(--leading-snug);
	}

	.form-field-description {
		color: var(--text-secondary);
	}

	.form-field-error {
		display: flex;
		align-items: flex-start;
		gap: var(--space-1);
		color: var(--status-danger-fg);

		/* Empty: visually hidden but still in the accessibility tree, so the
		   live region is registered before the first error arrives. */
		&:not(:has(span)) {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip-path: inset(50%);
		}

		& svg {
			flex: none;
			width: 14px;
			height: 14px;
			margin-top: 1px;
		}
	}
</style>
