# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

`@crown/design` has two layers of users:

- **Developers** building The Crown Bar's internal web apps, who consume the library as an npm package (Svelte 5 components + CSS token stylesheets).
- **People using those apps**, mainly:
  - **Owner and managers, at a desk:** payroll, event planning, bookkeeping-adjacent admin. Long, focused sessions with lots of data entry.
  - **Employees, mostly off-shift:** checking their own hours, shifts and events, typically on a phone. The components are not built for mid-service use behind the bar.

No external audience (event clients, shop customers) is a confirmed user of these components.

## Product Purpose

Provide one shared, consistent UI layer for every internal Crown app, so each new tool looks and behaves like Crown without redoing components, and the brand stays coherent across products. Success: a new internal app can be assembled from library components and tokens alone, and works properly in German, on desktop and on phone.

## Positioning

A small company's own design system, not a general-purpose kit: it implements The Crown Bar's brand (strict black and white, warm neutrals) and Swiss conventions (de-CH dates, Monday-first weeks, 24h time) by default, and solves Crown's real workflows, e.g. date-time ranges for shifts that cross midnight.

## Operating Context

- Consuming apps: payroll, event planning, and other internal tools (the README also mentions a shop; its audience is unconfirmed).
- The bar is a cocktail bar and event-catering business in Rapperswil, Switzerland. Shifts often run past midnight.
- Data-entry heavy: dates, times, shifts, amounts, people. Pickers open on click anywhere in the field; typed input is a secondary path.
- Mixed devices: desktop for management work; phones for employees (native time input on coarse pointers).

## Capabilities and Constraints

- Svelte 5 (runes) + SvelteKit 2, packaged with `@sveltejs/package`; Bits UI for complex primitives; `@internationalized/date` for date/time.
- No Tailwind: CSS custom properties only, via exported token stylesheets (`@crown/design/styles`, opt-in `@crown/design/styles/base`).
- Light and dark themes (`[data-theme="dark"]`).
- Locale defaults: `de-CH`, `weekStartsOn=1`, 24h. Overridable via props.
- **UI language is German only.** Any built-in component copy (labels, empty states, aria text) defaults to German.
- Floating panels portal to `<body>` and must stack above modals (`--z-popover`).
- Motion must be functional, never decorative, and degrade under `prefers-reduced-motion`.
- No test suite; the bar for an agent's change is `npm run check`. The owner reviews visuals and behavior personally.
- **Open:** the audience of the "shop" app, and whether customer-facing use is ever in scope.

## Brand Commitments

The code is the authority: tokens in `src/lib/styles/` (derived from the Claude Design bundle for The Crown Bar) capture the brand. Strict black and white with warm neutrals, sharp radii (4px default), hairline borders, generous spacing; Tiempos Fine for display only, Helvetica Now (system fallback) for all UI. No further brand rules beyond what the code encodes.

## Evidence on Hand

- Component source: `src/lib/components/`; tokens: `src/lib/styles/`.
- Dev preview routes: `src/routes/+page.svelte` (kitchen sink), `src/routes/colors/`, `src/routes/lab/{overlays,forms,datetime,feedback}/`.
- No usage analytics, user research or screenshots of consuming apps are in this repo. Don't invent them.

## Product Principles

1. **Crown by default.** Brand, German copy and Swiss conventions come built in; consumers shouldn't need to configure them.
2. **Built for real admin work.** Prefer fast, forgiving data entry (click-anywhere pickers, freeform time parsing) over cleverness.
3. **One way to do a thing.** Shared tokens and components over per-app variations; reuse is the point.
4. **Restraint is the brand.** Precision in details (hairlines, spacing, functional motion) carries identity, not ornament.
5. **Works on the phone too.** Employee-facing flows must hold up on touch devices, deferring to native controls where they serve better.

## Accessibility & Inclusion

Best effort, no formal standard: solid keyboard support, visible focus, screen-reader semantics (largely via Bits UI), sufficient contrast in both themes, and `prefers-reduced-motion` respected.
