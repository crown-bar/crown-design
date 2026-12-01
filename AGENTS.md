# AGENTS.md

## What this is

`@crown/design` — a Svelte 5 (runes mode) component library for The Crown Bar (cocktail bar / event catering, Rapperswil, Switzerland). Provides shared UI components for internal web apps (payroll, event planning, etc.). Built on SvelteKit 2 + `@sveltejs/package`. No Tailwind — styling is CSS custom properties only.

Brand: strict black & white with warm neutrals, sharp radii (4px default), hairline borders, generous spacing. Tiempos Fine (serif, display only) + Helvetica Now (system fallback, all UI).

## Stack

- Svelte 5 (runes), SvelteKit 2
- `bits-ui` for complex interactive primitives (Select, Dialog, Tooltip, Menu, Calendar/DateField/TimeField/DatePicker family, etc.)
- `@internationalized/date` (regular dependency, not peer) for date/time components
- `publint` for package export validation
- No test runner / no lint script configured in `package.json` — only `check` (`svelte-kit sync && svelte-check`)

## Package exports

- `.` → components barrel (`src/lib/index.ts`)
- `./styles` → `dist/styles/tokens.css` (tokens only, no resets)
- `./styles/base` → `dist/styles/base.css` (opt-in resets + `.crown-display`, `.crown-eyebrow`, etc.)

## Token structure (`src/lib/styles/`)

- `tokens.css` — `@import` entry point
- `fonts.css` — Tiempos Fine `@font-face` (12 weights)
- `colors.css` — color tokens + dark mode (`[data-theme="dark"]`)
- `typography.css` — type scale, weights, line heights, letter spacing
- `spacing.css` — spacing, radii, shadows, motion tokens, z-index (+ reduced-motion overrides)
- `motion.css` — shared keyframes (define-only), e.g. the floating-panel enter `--crown-panel-enter`
- `base.css` — opt-in resets + display/eyebrow utility classes

Z-index layer order: `--z-base` < `--z-sticky` < `--z-overlay` < `--z-modal` (Dialog, Sheet) < `--z-popover` (every portalled floating panel — Select, Combobox, Menu, Popover, Tooltip, TagsInput, date/time picker dropdowns) < `--z-toast`. Any new floating panel must use `--z-popover`, never `--z-overlay` or a `calc()` off `--z-modal` — panels are portalled to `<body>` and must sit above modals to work inside a Dialog/Sheet. Bits UI copies the panel's computed z-index onto its floating wrapper, so setting it on the panel is enough.

Motion tokens (in `spacing.css`): easings `--ease-standard` / `--ease-out` (enters) / `--ease-in` (exits) / `--ease-emphasis` / `--ease-spring` (tiny overshoot, small tactile confirmations only — check, switch thumb, radio dot; never panels); durations `--duration-instant|fast|normal|slow|slower`; distances `--motion-shift-sm|md|lg`, `--motion-scale-in`, `--motion-press`. Under `prefers-reduced-motion` the distance/scale tokens collapse to 0/1 so animations built from them degrade to crossfades automatically — continuous animations (spinners, shimmer, indeterminate bars) still need their own media guard. Motion must be functional (clarify state, origin, direction or confirm an action), never decorative; exits run ~2/3 of the enter duration; nothing visible at mount animates in; focus rings never transition.

Floating-panel enter is a **keyframe animation**, not a `data-starting-style` transition: put `transform-origin: var(--bits-floating-transform-origin); animation: var(--crown-panel-enter);` on the panel and a `[data-ending-style]` rule with an opacity/scale transition (`--duration-fast`, `--ease-in`, `animation: none`). Reason: Bits reports the *requested* `data-side` until Floating UI has positioned the panel, so a transition locks in the wrong drift direction whenever the panel flips; swapping the keyframe name restarts it correctly.

Control tokens: interactive controls (inputs, checkbox, radio, switch track) are outlined with `--border-control` / `--border-control-hover` (≥3:1, WCAG 1.4.11) — `--border-default`/`--border-strong` are decorative hairlines only and must not outline a control. Focus on every control is the 2px `--focus-ring` outline (inputs offset 1px, buttons 2px); no box-shadow halos. Placeholders use `--text-tertiary`. Heights use `--control-height-sm|md|lg` (32/40/48), disabled opacity uses `--opacity-disabled`, touch hit areas use `--touch-target` (44px), table rows `--table-row-compact|default`. Status fills (`--status-*-bg`) are themed in `colors.css` for dark mode — never add per-component `[data-theme='dark']` overrides for status colours.

Always use existing Crown token names (`--action-primary`, `--surface-card`, `--text-primary`, `--border-default`, `--radius-sm`, `--duration-fast`, etc.) — never invent new ones.

## Component conventions

- Each component lives in `src/lib/components/<Name>/` with `<Name>.svelte` + `index.ts`. Namespaced components (Select, Dialog, Tooltip, Menu, Tabs, Accordion, SplitPanel, RadioGroup, Table, AppShell) export `* as Name` instead of a single default.
- Prop API: semantic variants (`variant="primary"`, `size="sm"`) plus individual token-override props (`color`, `radius`, etc.) applied via Svelte's `style:--var` syntax (e.g. sets `--btn-accent`, `--btn-radius`).
- Bits UI re-exports the same underlying `.svelte` files across related namespaces (e.g. `DatePicker.Header` is literally `Calendar.Header`) — build shared chrome (nav buttons, headers) once and reuse via relative import rather than duplicating.
- Date/time components default to Swiss locale (`locale="de-CH"`, `weekStartsOn={1}`, `hourCycle={24}`), overridable via props.
- Date/time and other overlay-backed inputs default to **click-anywhere-opens-overlay**: clicking any part of the field opens the picker, not just a small trigger icon. Typing into segments still works as a secondary path. Watch for: focus traps stealing focus from editable text (`trapFocus={false}` on `Popover.Content`), and double-toggle bugs if both a wrapper `onclick` and a dedicated trigger button call open/toggle logic.
- `TimePicker` is hand-built (not a Bits UI wrapper) — text input + custom Popover dropdown on desktop, native `<input type="time">` on coarse-pointer/touch devices (checked client-side via `matchMedia('(pointer: coarse)')` in `onMount`). Freeform typed input (e.g. "1900", "730pm") parses on blur/Enter.
- Only reuse an identical CSS class name across components while the rules stay byte-for-byte identical. The moment one needs to diverge, give it its own class name (see `DateField`/`TimeField` history — they used to share `.date-field` with `DatePicker`/`DateRangePicker` until sizing rules diverged).
- Built-in copy is German. Every string a component renders on its own (aria-labels, placeholders, empty text) comes from `src/lib/labels.ts` (exported as `labels`) and is exposed as a `*Label` prop for override. Never hardcode English.
- Every control takes `invalid` (sets `aria-invalid` + `data-invalid`). Errors are shown through `FormField`, which passes `id`, `aria-describedby`, `aria-required` and `invalid` to its control via `{#snippet children(field)}<Control {...field} />{/snippet}`. Hand-built inputs (Combobox, TagsInput, TimePicker) accept `aria-describedby`/`aria-required` explicitly and forward them to their text input.
- Touch targets: anything tappable smaller than `--touch-target` gets a `@media (pointer: coarse)` pseudo-element hit area (centred, `--touch-target` square) rather than a bigger drawn size; option rows get `min-height: var(--touch-target)`.
- Composite inputs (date/time pickers) take `id`, `invalid`, `aria-describedby`, `aria-labelledby`, `aria-required` and forward them to the focusable part; FormField passes `aria-labelledby` because a label `for` cannot name a segmented group.
- Never silently change a user's number: NumberInput flags unreadable or out-of-range input (`issue`) instead of clamping or clearing it.
- Responsive layout inside a component is **width-driven** (container queries on the component's own wrapper, e.g. `DateTimeRangePicker` stacks below 36rem, `Table stack` below 30rem), not viewport media queries — the same component sits in wide dialogs and phone columns.
- Anything pinned to a screen edge (AppShell header/main, Toaster, Sheet) pads with `env(safe-area-inset-*)`. These resolve to 0 unless the consuming app's viewport meta has `viewport-fit=cover` (the demo `src/app.html` sets it).
- Hover styles go inside `@media (hover: hover)` so a tapped control doesn't keep its hover fill on touch.
- Generated ids use `$props.id()` (SSR-stable), not module counters or `Math.random()`.
- Boolean `data-*` attributes: always write `data-foo={cond ? true : undefined}`, never `data-foo={cond}` — Svelte does not omit falsy custom `data-*` attributes, so `data-foo="false"` still matches the CSS `[data-foo]` selector.

## Current component list

Primitives: Button (`loading`, `href`), Badge, Avatar, Separator, TextReveal (staggered per-character title reveal, 660ms total)
Form: Label, FormField, Input, NumberInput (CHF/units, de-CH parse/format), Textarea, Checkbox, Switch, Slider, RadioGroup, Select
Feedback: Alert, Toast, Toaster (+ imperative `toast()` / `toast.dismiss()`; mount one `<Toaster />` per app; `action: { label, onClick }` for undo — default duration becomes 10s; danger toasts are announced assertively via a hidden `role=alert` region), Spinner, Progress (`value={null}` = indeterminate), Skeleton
Overlay: Dialog (`showClose` default true, `description`; header/footer fixed, body scrolls), ConfirmDialog (Bits AlertDialog; `onConfirm` may return a promise → busy button, stays open and shows `errorLabel` on reject; Cancel gets initial focus), Sheet, Popover, Tooltip (wrap groups in `Tooltip.Provider` for skip-delay), Menu
Navigation: Tabs, Pagination, AppShell (Root, Nav, NavGroup, NavItem — sidebar → Sheet below 960px)
Layout: Card, Accordion, SplitPanel, Table (Root, Header, Body, Footer, Row, Head, Cell — namespaced; `stack` on Root restacks rows into label/value blocks below 30rem of container width — give cells `label`, the name cell `primary`), EmptyState
Date/Time: Calendar, DateField, TimeField, DatePicker, DateRangePicker, TimePicker, DateTimePicker, DateTimeRangePicker

This list drifts — verify against `src/lib/index.ts` and `src/lib/components/` before trusting it. `components.md` in the repo root tracks a checklist but is not kept fully in sync (e.g. it still lists Popover/Sheet/Dropdown Menu/Skeleton as unbuilt or missing entirely — check the actual source, not just that file).

## Demo / preview routes

- `src/routes/+page.svelte` — kitchen-sink demo of components
- `src/routes/colors/+page.svelte` — color token preview
- `src/routes/lab/{overlays,forms,datetime,feedback}/+page.svelte` — motion lab pages for exercising animations
- `src/routes/lab/data/+page.svelte` — AppShell + FormField/NumberInput form + sortable Table + Pagination + EmptyState, with a dark-mode switch

These are dev-only preview pages, not part of the published package.

## Working in this repo

- This directory is **not** a git repository — there is no `.git` here. Don't assume git commands work.
- No test suite exists. Always confirm the project compiles/type-checks cleanly: `npm run check` (runs `svelte-kit sync && svelte-check`).
- Visual and behavioural checks in **Chrome are allowed** (Claude in Chrome): run `npm run dev`, open the relevant demo route (`/`, `/lab/*`) in a new tab, and look at the rendered result — light and dark mode, and a narrow (~390px) viewport for anything touch- or phone-related. Useful for motion, focus rings, overlays and layout that a type-check can't catch. Don't use Playwright or other headless/visual-regression tooling, and stop the dev server afterwards if you started it. The user still does the final review.
