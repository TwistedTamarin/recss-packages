# Designing with recss

Use the framework to support a clear visual idea. Utility coverage alone does not make an interface feel intentional. First understand the product, its audience, and the task the page should make easy; then choose a visual direction and express it consistently with recss tokens and utilities.

## Establish a visual system

1. Pick a clear direction that fits the product: editorial, warm and tactile, technical, quiet and minimal, energetic, or another specific mood. Avoid defaulting every project to the same blue gradient, rounded white cards, and generic dashboard layout.
2. Set a small palette with a canvas, surface, primary ink, muted ink, line, and one deliberate accent. Use semantic tokens such as `bg-canvas`, `bg-paper`, `text-ink`, `text-ink-muted`, and `border-line`; introduce a named `--color-brand-*` family when the product needs an accent system.
3. Use a type hierarchy with a purposeful display face, readable body text, and a consistent measure. Keep dense labels and supporting copy visibly subordinate. Use `max-w-prose`, `leading-relaxed`, and the supported text-size scale where suitable.
4. Define a spacing rhythm with the shared `--spacing` scale. Use a few consistent surface treatments, corner radii, border tones, and shadow levels instead of giving every element a different treatment.
5. Apply design decisions across the full page: navigation, content, empty/loading/error states, and footer. A polished hero followed by generic sections feels unfinished.

## Compose the page around its job

- Make the primary action and page purpose obvious in the first viewport. Use a concise heading, useful supporting sentence, and an action with a clear outcome.
- Group related information by meaning. Use headings, spacing, and background changes to create hierarchy before adding card borders or shadows.
- Keep each section focused. Use grids for real comparison or repeated content, not simply to fill space. Break long pages with changes in composition and text/image balance.
- Use realistic, specific content. Repeated placeholder copy, invented metrics, and meaningless badges weaken the design.
- Keep actions visually distinct by priority. Reserve the strongest color and largest treatment for the primary action; use quieter secondary actions.
- Provide complete states when the task needs them: empty, loading, success, failure, disabled, and validation feedback. Make status understandable in text as well as color.

## Responsive layout

- Design the narrow layout deliberately first. Keep important content in a natural reading order and let columns stack into that order.
- Add `sm:`, `md:`, `lg:`, `xl:`, or `2xl:` variants only when the layout needs a meaningful change. These use fixed built-in thresholds; don’t assume CSS breakpoint token edits move them.
- Prefer flexible widths, `max-w-*` constraints, readable text measures, and grid/flex composition over fixed page widths. Avoid horizontal overflow at narrow sizes.
- Keep navigation and actions usable at small widths. Allow text to wrap; use `ux-break` for long URLs or identifiers and `ux-truncate` only when the full value remains available through the content or interaction.
- For embedded cards and panels that vary independently from the viewport, consider the documented named container variants. Confirm the parent establishes a compatible container using ordinary CSS or supported project styles.
- Use logical spacing (`ps`, `pe`, `ms`, `me`, `start`, `end`) when the layout should work in right-to-left writing directions.

## Accessibility and interaction quality

- Use native elements for their built-in behavior: links for navigation, buttons for actions, headings in a meaningful hierarchy, and form elements with visible text labels. Avoid making a generic container behave like a control.
- Keep keyboard focus visible. Use `focus-visible:` styling or `ux-focus`; never remove an outline without replacing it with a strong visible focus indicator.
- Keep text and controls distinguishable against their backgrounds. Do not rely on color alone to communicate status, required state, selection, or errors.
- Give compact interactive targets enough room. `ux-target` provides a 2.75rem minimum inline/block size; preserve spacing between adjacent controls.
- Use motion to communicate state, not as decoration that blocks reading or operation. Honor reduced motion with `ux-motion` and avoid essential meaning in animation.
- Provide useful error text near the relevant field and preserve entered values when appropriate. Keep validation states legible in high contrast and without color-only cues.
- Make content zoomable and resilient to larger text. Avoid fixed heights for content panels and controls unless the design has a clear reason.
- Prefer semantic HTML and the framework’s native state selectors. Do not add ARIA labels or controls.

## Use recss utilities well

- Start with a small set of utilities that express layout, spacing, type, color, and states. Keep class lists readable and grouped consistently.
- Use built-in semantic and palette tokens for repeated decisions. Add project CSS custom properties for a consistent brand scale; keep one-off values in ordinary CSS.
- Keep every complete utility string statically present in a scanned source file. For finite variants, map values to complete strings rather than assembling fragments.
- Use variants for state and responsive changes, but don’t duplicate declarations that already belong in the base style. Check the [catalog](catalog.md) for exact supported forms.
- Use `@apply` for shared plain utility bundles when it improves consistency. Since variants are not supported inside `@apply`, put states in ordinary CSS selectors or markup classes.
- Use UX helpers where their behavior matches the need: `ux-safe-area` for edge-aware page padding, `ux-anchor` for sticky-header scroll clearance, `ux-stack` for repeated vertical rhythm, and `ux-scroll` for bounded scrolling regions.
- When a style is unsupported, write a clear conventional CSS rule or use the framework-native platform pattern. Do not add a plausible class and assume it works.

## Dark themes

Use semantic tokens for surfaces and text so the same component styles can work across themes. Put alternate values under `:root[data-theme="dark"]`, and use the `dark:` variant only under an ancestor carrying that exact attribute. Check borders, muted text, focus, selected states, imagery, and shadows in both themes. Do not assume the OS color-scheme preference activates recss dark mode.

## Review the result

Before handing off, inspect the interface at a narrow and a wide viewport and check:

- The main task and primary action are immediately clear.
- Text is readable, content has a sensible line length, and the visual hierarchy is consistent.
- Layout wraps without clipping or accidental horizontal scroll.
- Keyboard focus is visible and follows the visual order.
- Interactive targets have enough size and separation.
- Hover, focus, active, disabled, success, and error states are understandable.
- Reduced-motion behavior and dark-theme states remain usable when those features are present.
- The actual utility names appear in the [catalog](catalog.md), and generated CSS can see each class in scanned source.
