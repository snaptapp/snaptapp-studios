# Match the studio site to the More or Less colors

## What changes
- The whole site switches to the game's own look: near-black backgrounds, neon lime main buttons and highlights, with red, purple and amber accents, using the game's exact values.
- The logo artwork stays unchanged.
- The sample round demo already uses the game look, so it stays as it is.
- Layout, copy, links and pages stay the same.

## Steps
1. Remove the plum/berry color overrides so the game's own colors apply everywhere.
2. Check the site's own styles for any leftover plum, berry or coral values, such as dot grid, cookie banner, cards, focus rings and the yellow Support callout, and point them at the game colors.
3. Make sure text on lime buttons stays readable (dark text on lime) and the focus outline is lime.
4. Update the browser theme color and app manifest color to the game's background.
5. Check the homepage, products, company, support, legal and API pages on desktop and phone.
6. Update the saved palette preference and the project note that ruled out black + neon lime, because you now want the full game match.

## Technical details
- In `src/styles.css`, remove the `--ds-arena-color-*` and `--ds-arena-shadow-*` overrides from the `html:root` block, keeping the selector approach so vendor token order cannot change colors at hydration.
- Search `src/site.css` and route files for hardcoded hex/rgba values and replace them with `var(--ds-arena-color-*)` tokens.
- Update `theme_color`/`background_color` in the manifest and the root `theme-color` meta to the design system's background token value.
- Update `mem://palette.md` and the AGENTS.md palette rule.
