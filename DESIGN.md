---
name: The Crown Bar
description: Strict black and white with warm neutrals; crisp, tactile admin UI for Crown's internal apps.
colors:
  crown-black: "#000000"
  crown-white: "#ffffff"
  neutral-0: "#ffffff"
  neutral-50: "#f8f7f5"
  neutral-100: "#f0efec"
  neutral-200: "#e4e2dd"
  neutral-300: "#cecbc3"
  neutral-400: "#a8a59c"
  neutral-500: "#7d7a71"
  neutral-600: "#57544e"
  neutral-700: "#3a3935"
  neutral-800: "#232220"
  neutral-900: "#141312"
  neutral-950: "#0a0a09"
  green-600: "#1d7350"
  green-100: "#e3f0e9"
  gold-600: "#8c5d16"
  gold-100: "#f4ebda"
  red-600: "#c22a2a"
  red-100: "#f6e3e2"
  blue-600: "#2d5e97"
  blue-100: "#e3eaf2"
  text-tertiary: "#75726a"
typography:
  display:
    fontFamily: "Tiempos Fine, Times New Roman, Georgia, serif"
    fontSize: "48px"
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Helvetica Now, Helvetica Neue, Helvetica, Arial, Segoe UI, Roboto, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Helvetica Now, Helvetica Neue, Helvetica, Arial, Segoe UI, Roboto, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: "Helvetica Now, Helvetica Neue, Helvetica, Arial, Segoe UI, Roboto, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Helvetica Now, Helvetica Neue, Helvetica, Arial, Segoe UI, Roboto, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.01em"
  eyebrow:
    fontFamily: "Helvetica Now, Helvetica Neue, Helvetica, Arial, Segoe UI, Roboto, sans-serif"
    fontSize: "11px"
    fontWeight: 600
    letterSpacing: "0.14em"
  mono:
    fontFamily: "SFMono-Regular, ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: "13px"
    fontWeight: 400
rounded:
  none: "0"
  xs: "2px"
  sm: "4px"
  md: "6px"
  lg: "10px"
  pill: "999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "8": "32px"
  "10": "40px"
  "12": "48px"
  "16": "64px"
  "20": "80px"
  "24": "96px"
components:
  button-primary:
    backgroundColor: "{colors.crown-black}"
    textColor: "{colors.neutral-0}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 18px"
    height: "40px"
  button-primary-active:
    backgroundColor: "{colors.neutral-700}"
  button-secondary:
    backgroundColor: "{colors.neutral-0}"
    textColor: "{colors.neutral-900}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 18px"
    height: "40px"
  button-secondary-hover:
    backgroundColor: "{colors.neutral-200}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.neutral-900}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 18px"
    height: "40px"
  button-danger:
    backgroundColor: "{colors.red-600}"
    textColor: "{colors.neutral-0}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 18px"
    height: "40px"
  button-sm:
    padding: "0 12px"
    height: "32px"
  button-lg:
    padding: "0 24px"
    height: "48px"
  input:
    backgroundColor: "{colors.neutral-0}"
    textColor: "{colors.neutral-900}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "40px"
  input-disabled:
    backgroundColor: "{colors.neutral-100}"
    textColor: "{colors.neutral-400}"
  card:
    backgroundColor: "{colors.neutral-0}"
    rounded: "{rounded.md}"
    padding: "20px"
  dialog:
    backgroundColor: "{colors.neutral-0}"
    rounded: "{rounded.lg}"
    width: "480px"
  menu:
    backgroundColor: "{colors.neutral-0}"
    rounded: "{rounded.md}"
    padding: "6px"
    width: "200px"
  menu-item:
    textColor: "{colors.neutral-900}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
  menu-item-highlighted:
    backgroundColor: "{colors.neutral-100}"
  badge-neutral:
    backgroundColor: "{colors.neutral-100}"
    textColor: "{colors.neutral-900}"
    rounded: "{rounded.pill}"
    padding: "0 9px"
    height: "22px"
  badge-success:
    backgroundColor: "{colors.green-100}"
    textColor: "{colors.green-600}"
    rounded: "{rounded.pill}"
    padding: "0 9px"
    height: "22px"
  badge-solid:
    backgroundColor: "{colors.crown-black}"
    textColor: "{colors.neutral-0}"
    rounded: "{rounded.pill}"
    padding: "0 9px"
    height: "22px"
  checkbox:
    backgroundColor: "{colors.neutral-0}"
    rounded: "{rounded.xs}"
    size: "18px"
  checkbox-checked:
    backgroundColor: "{colors.crown-black}"
    textColor: "{colors.neutral-0}"
  switch:
    backgroundColor: "{colors.neutral-500}"
    rounded: "{rounded.pill}"
    width: "40px"
    height: "22px"
  switch-checked:
    backgroundColor: "{colors.crown-black}"
  tabs-trigger:
    textColor: "{colors.neutral-600}"
    typography: "{typography.label}"
    padding: "12px 16px"
  tabs-trigger-active:
    textColor: "{colors.neutral-900}"
  number-input:
    backgroundColor: "{colors.neutral-0}"
    textColor: "{colors.neutral-900}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "40px"
  table:
    backgroundColor: "{colors.neutral-0}"
    rounded: "{rounded.md}"
  table-row:
    height: "44px"
  table-row-compact:
    height: "36px"
  table-head:
    textColor: "{colors.neutral-600}"
  table-footer:
    backgroundColor: "{colors.neutral-100}"
  pagination-button:
    textColor: "{colors.neutral-600}"
    rounded: "{rounded.sm}"
    size: "40px"
  pagination-button-current:
    textColor: "{colors.neutral-900}"
  nav-item:
    textColor: "{colors.neutral-600}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "40px"
  nav-item-active:
    backgroundColor: "{colors.neutral-200}"
    textColor: "{colors.neutral-900}"
  empty-state:
    width: "44ch"
---

# Design System: The Crown Bar

## Overview

**Creative North Star: "The Back Office of a Good Bar"**

The calm after close: glasses polished and racked, the till counted, everything where it belongs. Crown's internal tools carry that same order into payroll, shift planning and event admin. Surfaces are quiet, warm off-white rather than clinical, and the only real colour is black. Identity lives in precision: a hairline border at exactly the right weight, generous space around data, a 4px corner that reads as sharp but not hostile.

Restraint does not mean inert. Controls are **crisp and tactile**: buttons press down under the finger, a fill slides in on hover, a checkmark draws itself, a switch thumb lands with a hair of overshoot. Every motion confirms an action or explains where something came from; nothing moves to decorate. The serif appears rarely, as a signature at display sizes, while the grotesque does all the work.

The system is dense enough for long desk sessions of data entry and holds up on a phone for employees checking their own hours. Light and dark themes are both first-class; dark mode inverts to white-on-black and lifts the status colours so they stay legible.

**Key Characteristics:**
- Black and white brand, warm-neutral scale for everything between.
- Hairline (1px) borders define structure; shadows appear only on floating surfaces.
- Sharp, small radii (2–10px), pill shapes reserved for badges, tags and switches.
- Tiempos Fine for display only; Helvetica Now for all UI.
- Tactile, functional motion with token-driven durations that collapse under reduced motion.
- Swiss conventions throughout: German copy, de-CH dates, 24h time.

## Colors

A monochrome palette: Crown black and white at the poles, a warm Linen-to-Espresso neutral scale between them, and four muted status accents used sparingly.

### Primary
- **Crown Black** (`crown-black`): the action colour. Primary buttons, checked checkboxes and switches, the active-tab indicator, solid badges. In dark mode the action role flips to **Crown White** (`crown-white`) and `--text-on-accent` flips to near-black to match.

### Neutral
The Linen-to-Espresso scale (`neutral-0` … `neutral-950`) carries every surface, border and text role. Components never reference it directly by step when a semantic token exists:
- **Linen** (`neutral-50`): the page ground (`--surface-page`). Warm, never pure white.
- **White** (`neutral-0`): cards, inputs, dialogs, menus (`--surface-card`).
- **Pale Linen** (`neutral-100`): sunken wells and hover fills (`--surface-sunken`, `--surface-hover`).
- **Stone** (`neutral-200` → `neutral-400`): decorative hairlines, subtle to strong (`--border-subtle`, `--border-default`, `--border-strong`), active fills, disabled text.
- **Slate** (`neutral-500` → `neutral-600`): control boundaries (`--border-control`, `--border-control-hover`) — inputs, checkboxes, radios, the switch track. These must hold 3:1 against the surface, which Stone cannot.
- **Tertiary text** (`--text-tertiary`, #75726a / dark #85827a): placeholders and muted metadata. Lighter than secondary so an empty field never reads as filled, still ≥4.5:1 on cards.
- **Warm Graphite** (`neutral-600`): secondary text (`--text-secondary`).
- **Espresso** (`neutral-900`): primary text (`--text-primary`) and the focus ring.
- **Deep Espresso** (`neutral-950`): the base of every shadow and scrim, mixed at low opacity.

In dark mode the semantic tokens remap onto the same scale: page is Crown Black, cards `neutral-900`, sunken `neutral-950`, hover `neutral-800`, text `neutral-50` / `neutral-400`.

### Status accents
Muted, premium, and paired as a strong foreground (`-600`) with a pale fill (`-100`). Every `-600` holds ≥4.5:1 as text on white and on its own `-100` fill, because status badges are read, not just seen:
- **Bottle Green** (`green-600` / `green-100`): success.
- **Aged Gold** (`gold-600` / `gold-100`): warning.
- **Campari Red** (`red-600` / `red-100`): danger and destructive actions.
- **Ink Blue** (`blue-600` / `blue-100`): info.

In dark mode the `-600` values lift (#27ce87, #efa939, #ff5c5c, #4089dd) and `--status-*-bg` becomes a 16% tint of the lifted accent over `neutral-950`, because pastel fills wash out on black. Text stays `--status-*-fg` in both themes (≥4.5:1 on its own fill), so no component carries a dark-mode override for status colours.

### Named Rules
**The One Colour Rule.** Black (white in dark mode) is the only action colour. A coloured primary button is never correct; the only coloured button is `danger`.

**The Sparing Accent Rule.** Status colours signal state first. They may tint data where categories genuinely need telling apart (charts, category tags), but never become decoration, backgrounds for whole sections, or brand colour.

**The Semantic Token Rule.** Components consume role tokens (`--surface-card`, `--text-secondary`, `--border-default`, `--border-control`), never raw neutral steps, so dark mode works for free. Use `--surface-hover`, not `--surface-sunken`, for anything that must stay visible on its own against the page.

## Typography

**Display Font:** Tiempos Fine (with Times New Roman, Georgia, serif)
**Body Font:** Helvetica Now (with Helvetica Neue, Helvetica, Arial, Segoe UI, Roboto, sans-serif)
**Label/Mono Font:** SF Mono (with ui-monospace, Menlo, Consolas, monospace) for code and tabular values where needed

**Character:** A heavy, tightly tracked serif used like a signature on a menu, against a neutral Swiss grotesque that does every piece of actual work.

### Hierarchy
- **Display** (Black 900, 26–88px scale, line-height 1.05, tracking -0.02em): page and section titles via `.crown-display`. The scale steps are 26 / 34 / 48 / 64 / 88px. Never below 22px.
- **Poster** (Helvetica Now Black 900, display sizes, line-height 1.05, tracking -0.02em): `.crown-poster`, the sans alternative for loud display moments.
- **Headline** (Semibold 600, 20–24px, line-height 1.2): large in-app headings, and dialog titles at 20px.
- **Title** (Semibold 600, 16px, line-height 1.2): card titles.
- **Body** (Regular 400, 14px, line-height 1.5): component body text, inputs, menu items; 16px on the page body via the base layer. Inputs grow to 16px on coarse pointers so iOS doesn't zoom.
- **Label** (Medium 500, 14px, line-height 1, tracking 0.01em): buttons and tabs.
- **Eyebrow** (Semibold 600, 11px, tracking 0.14em, uppercase): `.crown-eyebrow`, small kicker above a title, always secondary text colour.
- **Badge** (Semibold 600, 11px, tracking 0.02em): badges and tags.

### Named Rules
**The Serif Is a Signature Rule.** Tiempos Fine appears only at display sizes (above 22px), mostly at weight 900. Never in buttons, labels, body copy, tables or form fields.

**The Two-Weight UI Rule.** UI text lives on Regular, Medium and Semibold. Bold and Black belong to display.

## Layout

Spacing is a 4px grid (`--space-1` … `--space-24`), used generously: 20px card padding, 24px dialog padding, 12–16px gaps between controls. Controls share three heights across the library (sm 32px, md 40px, lg 48px) so buttons, inputs, selects and pickers line up in any row.

App shell tokens: content max-width `--container-max` (1200px), sidebar `--sidebar-width` (264px), header `--header-height` (60px). There are no breakpoint tokens; responsive behaviour is decided per app, and the library adapts by input type instead of viewport (`@media (pointer: coarse)`): larger input text, and native `<input type="time">` on touch devices.

Fields stretch to their container by default (`width: 100%`), except those whose content is short and fixed (TimePicker, DateField, TimeField), which hug their content.

**The Same Height Rule.** Anything that sits in a row with a button matches one of the three control heights (`--control-height-sm|md|lg`: 32 / 40 / 48px). Don't invent a 36px input, and don't hardcode the pixel value — use the token.

## Elevation & Depth

Flat by default. Structure comes from hairline borders and tonal steps (page Linen → card White → sunken Pale Linen), not shadows. Shadows are low, neutral, and built from Deep Espresso at 4–18% opacity; they are never coloured. They exist to lift surfaces that float above the page, plus a single `--shadow-sm` lift on primary-button hover.

Cards may use a light frosted treatment (90% surface with a 12px backdrop blur) so they sit softly over patterned or coloured app backgrounds.

### Shadow Vocabulary
- **Hairline lift** (`--shadow-xs`: `0 1px 2px` at 6%): switch thumb.
- **Press lift** (`--shadow-sm`): primary button on hover, slider thumb.
- **Raised** (`--shadow-md`: `0 4px 12px` + `0 2px 4px`): elevated cards, tooltips, and Select / Combobox / TagsInput / date and time picker panels.
- **Floating** (`--shadow-lg`: `0 12px 32px` + `0 4px 8px`): menus, popovers, toasts.
- **Modal** (`--shadow-xl`: `0 24px 60px` at 18%): dialogs and sheets, over a 45% Deep Espresso scrim with a 2px blur.

### Named Rules
**The Float-Only Shadow Rule.** If it doesn't float above the page (overlay, popover, toast, dialog), it gets a border, not a shadow.

**The Popover Above Modal Rule.** Floating panels portal to `<body>` at `--z-popover` (1100), above `--z-modal` (1000), so a Select works inside a Dialog. Never stack a panel off the modal layer.

## Shapes

Angular and geometric. Small radii read as sharp without being harsh: 2px for checkboxes, 4px for buttons, inputs and menu items (the default), 6px for cards, menus, alerts and toasts, 10px only for dialogs, the largest surface. Pills (999px) are reserved for small status forms: badges, tags, switches, and the 3px accent bar inside alerts and toasts. Circles are for avatars, radio dots, switch thumbs and badge dots.

Borders are 1px hairlines: warm Stone for structure, Slate (`--border-control`) for anything you can type into or toggle. 2px (`--border-thick`) is used only for the focus ring and the active-tab indicator.

**The Nested Radius Rule.** Inner radius is never larger than outer: a 4px menu item sits inside a 6px menu, a 6px card inside a 10px dialog.

## Components

### Buttons
Crisp and physical: the colour slides in, the button presses down.
- **Shape:** gently squared (4px), overridable per instance with the `radius` prop.
- **Sizes:** sm 32px / 12px padding, md 40px / 18px padding, lg 48px / 24px padding; 14px Medium label (16px on lg).
- **Primary:** Crown Black fill, white label, matching hairline border.
- **Hover:** a darker fill slides in from the left (300%-wide gradient, `background-position` over `--duration-normal` with `--ease-emphasis`), border darkens, primary gains `--shadow-sm`. Hover-out runs slower (`--duration-slow`, `--ease-out`).
- **Active:** instant press to `scale(0.97)` (`--motion-press`, `--duration-instant`), fill drops to `--action-primary-active`, shadow clears.
- **Focus:** 2px `--focus-ring` outline offset 2px. Focus rings never transition.
- **Secondary:** card surface, Stone hairline, the slide-in fill is `--surface-active`.
- **Ghost:** transparent; hover reveals only a hairline border.
- **Danger:** Campari Red fill, `--text-on-accent` label, same slide and press.
- **Colour override:** the `color` prop exists for rare, deliberate cases; it is not a way to brand a primary action (The One Colour Rule).
- **Disabled:** `--opacity-disabled` (45%), no pointer events.
- **Loading:** `loading` keeps the button's width, hides the label and centres a 16px Spinner; full opacity (busy, not unavailable), `aria-busy` + `aria-disabled`. It stays focusable (no native `disabled`) and swallows clicks, so keyboard focus is not dropped mid-save.
- **Link:** `href` renders an `<a>` with identical styling.

### Badges & Tags
Small, pill-shaped, 22px tall, 11px Semibold. Tones neutral / success / warning / danger / info in `soft` (pale fill) or `outline` (hairline in the tone colour), plus `solid` in Crown Black. Optional 6px dot in `currentColor`. Neutral soft uses `--surface-hover` + `--text-primary` so it stays visible in dark mode. Tags add a 14px circular remove button with a 44px touch hit area.

### Cards / Containers
- **Corner Style:** 6px.
- **Background:** card White at 90% with a 12px backdrop blur; `flat` uses the sunken surface.
- **Shadow Strategy:** none by default; `elevated` adds `--shadow-md` (see Elevation & Depth).
- **Border:** `outline` and `elevated` use a `--border-subtle` hairline.
- **Internal Padding:** 20px; header-to-body gap 12px; footer right-aligned actions with 10px gap above a hairline rule.
- **Title:** 16px Semibold primary text, optionally preceded by an eyebrow; body 14px secondary text.

### Inputs / Fields
- **Style:** card White fill, `--border-control` hairline (≥3:1), 4px corners, 12px side padding, `--control-height-*`. Optional leading icon in secondary text colour. Placeholder in `--text-tertiary`.
- **Hover:** border steps up to `--border-control-hover`.
- **Focus:** the same 2px `--focus-ring` outline every other control uses (offset 1px), never transitioned. No halo.
- **Invalid:** Campari Red border, and the focus outline turns red. Never colour alone: wrap the control in `FormField` and give it an `error` message that names the problem and the fix. Every control (Input, Textarea, NumberInput, Select, Combobox, TagsInput, pickers, Checkbox, Radio, Switch) takes `invalid`.
- **FormField:** label above (or beside, `inline`, for Checkbox/Switch), optional 13px secondary description, and a 13px red error with an icon in a polite live region. It hands the control `id`, `aria-describedby`, `aria-required` and `invalid` through its snippet: `{#snippet children(field)}<Input {...field} />{/snippet}`.
- **NumberInput:** right-aligned tabular figures; `currency="CHF"` adds the code and 2 decimals; `unit` for h, %, Pers. The unit is read by screen readers as part of the description. Formats de-CH (1’250.50) on blur and reads Swiss, German and English notation (1'250.50, 1.250,50, 1,250.50, 1250,5): with both separators the last one is the decimal mark, a lone comma is decimal, repeated separators must be real thousands groups. **Money is never changed behind anyone's back:** unreadable text and values outside `min`/`max` stay in the field, the field turns invalid, a built-in message explains (standalone it shows its own message; inside a FormField use `bind:issue` + `showIssue={false}` and route the issue into FormField's `error`, so there is one message, below the help text), and the bound value keeps its last good state. Only explicit arrow-key stepping clamps to the range.
- **Date/time pickers in FormField:** DatePicker, DateRangePicker, DateTimePicker and DateTimeRangePicker accept `id`, `invalid`, `aria-describedby`, `aria-labelledby` and `aria-required`. FormField passes `aria-labelledby` (its label's id) because a `for` can't name a segmented group; composite pickers append hidden part names («Von», «Bis», «Datum», «Uhrzeit»).
- **FormField `group`:** renders a fieldset whose legend is the label — for a RadioGroup or a set of Checkboxes.
- **After a failed submit:** call `focusFirstInvalid()` (exported) so focus and scroll land on the first `[aria-invalid]` control.
- **Disabled:** sunken fill, subtle border, disabled text.
- **Date/time fields:** clicking anywhere on the field opens the picker overlay; typing into segments still works. Swiss defaults (de-CH, Monday-first, 24h).

### Checkbox, Switch, Radio
- **Checkbox:** 18px, 2px corners, hairline Stone border; checked fills Crown Black and the check **draws itself** via stroke-dashoffset (`--duration-normal`), fading out faster on uncheck.
- **Switch:** 40×22px pill, Stone track turning Crown Black when on; 16px white thumb with `--shadow-xs` travels 18px on `--ease-spring`, landing with a hair of overshoot.

### Floating panels (Menu, Select, Combobox, Popover, Tooltip, pickers)
- **Style:** card White, `--border-subtle` hairline, 6px corners, 6px inner padding, `--shadow-lg` (menus, popovers) or `--shadow-md` (selects, comboboxes, pickers, tooltips).
- **Items:** 8×10px padding, 4px corners, 14px text; highlight to `--surface-hover` lands instantly (0s) and trails off over `--duration-fast`, so keyboard navigation stays crisp. Danger items use red text.
- **Motion:** enter with the shared keyframe `--crown-panel-enter`: fade over `--duration-fast` plus a 4px drift away from the trigger while scaling up from 0.98, origin at the trigger edge. Exit: opacity and scale over `--duration-fast` on `--ease-in`.

### Dialog & Sheet
- **Dialog:** 480px wide (`--dialog-width`), 10px corners, subtle hairline, `--shadow-xl`, centred; header padding 22px/24px. Enters by fading and scaling from 0.96 over `--duration-normal`; exits over `--duration-fast`. Scrim: 45% Deep Espresso with 2px blur.
- **Structure:** a corner close icon (as on Sheet, 44px hit area on touch), title, optional `description` (14px secondary, also the accessible description). Header and footer stay put and only the body scrolls, capped at `100dvh − 48px`, so the actions are reachable on a short phone screen.
- **ConfirmDialog:** the confirmation step for consequential actions. An alert dialog (outside click doesn't dismiss, no close icon), 420px. The title is the question phrased as the action («Lohnlauf November als bezahlt markieren?»), the description says what happens and whether it can be undone, the confirm button names the action («Löschen», not «OK»), `danger` tone when destructive. «Abbrechen» takes first focus so Enter never confirms. While the action runs the button is busy and the dialog can't be dismissed; a failure keeps it open with a German retry message.

### Tables
- **Shape:** a `--border-subtle` hairline wrapper with 6px corners on the card surface; scrolls horizontally on narrow screens. No zebra stripes, no shadow.
- **Stacked (`stack`):** below 30rem of its own width, each row becomes a block: the `primary` cell as a 16px Medium title, every other cell as a line with its `label` in secondary text on the left and the value on the right, so amounts still align down the list. The totals row stacks the same way on the sunken surface. For phone views of employee data; sorting then needs its own control.
- **Rows:** `default` (`--table-row-default`, 44px, touch-safe) or `compact` (`--table-row-compact`, 36px) for dense entry; hairline `--border-subtle` dividers. Interactive rows hover to `--surface-hover`; selected rows sit on `--surface-active`.
- **Header:** 13px Medium secondary text over a `--border-default` rule. Sortable headers are real buttons with `aria-sort` and a two-chevron indicator; the active direction goes full strength.
- **Keyboard:** give the table a `label` and its scroll wrapper becomes a named, focusable region, so overflowing columns can be scrolled without a mouse.
- **Numbers:** `numeric` cells and `align="end"` heads are right-aligned tabular figures, so francs and hours line up. The footer is the totals row: Semibold on the sunken surface.

### Pagination & Empty states
- **Pagination:** ghost page buttons at control height; the current page gets a Crown Black hairline and Semibold, not a fill. On phones it collapses to previous / «3 / 12» / next.
- **EmptyState:** centred, max 44ch: optional 40px hairline icon tile, 16px Semibold title saying what's missing, secondary description saying what to do, and one action. `inline` inside tables and cards, `page` for a whole view.

### App shell
- **Desktop (≥960px):** a sticky `--sidebar-width` sidebar on the card surface with a hairline right edge, and a sticky `--header-height` top bar on the page ground. Nav items are 40px, 14px Medium secondary text; the current page gets `--surface-active` and Semibold primary text — never a side stripe.
- **Tablet/phone:** the sidebar moves into a left Sheet (named «Navigation») behind a 44px menu button; choosing an item closes it. Nav rows grow to 44px on touch.
- **Skip link:** the first Tab stop is «Zum Inhalt springen», hidden until focused, pinned top-left in inverse colours.

### Breakpoints
The library adapts by **input type** first (`@media (pointer: coarse)`: 44px `--touch-target` hit areas, native time input, 16px text against iOS zoom). Only two layouts switch on **window width**, because they are about space, not input: Pagination collapses to ‹ «3 / 12» › below **560px**, and the AppShell sidebar becomes a Sheet below **960px**. Components that can sit in any column switch on **their own width** (container queries) instead: DateTimeRangePicker stacks start over end below **36rem**, a `stack` Table restacks below **30rem**.

Anything pinned to a screen edge (AppShell header and main, Toaster, Sheet) pads with `env(safe-area-inset-*)` to clear the notch and home indicator; apps must set `viewport-fit=cover` in their viewport meta for this to apply. Hover styles live in `@media (hover: hover)` so a tapped control never keeps its hover state.

### Navigation (Tabs)
- **Style:** 14px Medium triggers in secondary text with 12×16px padding over a hairline baseline.
- **Active:** text goes primary and a 2px Crown Black indicator **slides** between triggers (transform-only, `--duration-slow`, `--ease-standard`; instant under reduced motion). Hover lifts text to primary. Vertical orientation moves the line to the right edge.

### Alerts & Toasts
Pale status fill (alerts) or card surface with `--shadow-lg` (toasts), 6px corners, subtle hairline, and a signature **3px pill accent bar** inset on the left edge in the tone colour, with an 18px tone-coloured icon. Title 14px Semibold.
- **Toast action:** at most one, as a 14px Semibold underlined text button («Rückgängig»), never a filled button; a toast with an action stays 10s instead of 5s. Offer the same action elsewhere too: a toast is easy to miss.
- **Announcements:** toasts are read politely; danger toasts interrupt (assertive), once.

## Do's and Don'ts

### Do:
- **Do** use Crown Black (white in dark mode) as the only action colour, via `--action-primary`.
- **Do** consume semantic tokens (`--surface-*`, `--text-*`, `--border-*`, `--status-*`) so both themes work without extra CSS.
- **Do** keep controls on the 32 / 40 / 48px height steps and the 4px spacing grid.
- **Do** separate with 1px hairlines and tonal surfaces; save shadows for floating layers.
- **Do** make motion functional and token-driven: enters on `--ease-out`, exits on `--ease-in` at about 2/3 the enter duration, travel from `--motion-shift-*` so reduced motion degrades to a crossfade.
- **Do** give tactile confirmation on small controls (press scale, drawn check, spring thumb), and only there.
- **Do** put floating panels at `--z-popover` with `--crown-panel-enter`.
- **Do** write built-in copy in German. Every string a component renders itself comes from `labels` (`src/lib/labels.ts`) and is overridable per instance (`closeLabel`, `removeLabel`, `emptyText`, …).
- **Do** give every tap target `--touch-target` (44px) on touch (`@media (pointer: coarse)`): option rows and pagination grow, small controls (checkbox, radio, switch, close and sort buttons) grow an invisible pseudo-element hit area instead.

### Don't:
- **Don't** use Tiempos Fine below 22px or anywhere in UI controls.
- **Don't** colour primary buttons, links or section backgrounds; status colours are for state and, sparingly, data.
- **Don't** use `--ease-spring` on panels or large surfaces.
- **Don't** animate anything visible at mount, and never transition focus rings.
- **Don't** put shadows on cards that don't float, or use coloured shadows.
- **Don't** use radii above 10px, or pills outside badges, tags and switches.
- **Don't** invent new token names; extend the existing ones.
