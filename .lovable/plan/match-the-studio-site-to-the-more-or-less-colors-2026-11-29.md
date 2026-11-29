# Match the studio site to the More or Less colors

## What changes
- The whole site switches to the game's own look: near-black backgrounds, neon lime main buttons and highlights, with red, purple and amber accents, using the game's exact values.
- The logo artwork stays unchanged.
- The sample round demo already uses the game look, so it stays as it is.
- Buttons stop lifting when you point at them. Every button gets a solid 3D edge underneath, and clicking pushes it down into that edge in place, like a physical key, the same way the game's answer buttons work.
- Layout, copy, links and pages stay the same.

## Steps
1. Remove the plum/berry color overrides so the game's own colors apply everywhere.
2. Check the site's own styles for any leftover plum, berry or coral values, such as dot grid, cookie banner, cards, focus rings and the yellow Support callout, and point them at the game colors.
3. Make sure text on lime buttons stays readable (dark text on lime) and the focus outline is lime.
4. Update the browser theme color and app manifest color to the game's background.
5. Give every button style (main, secondary, small) a 3D edge, remove the hover lift, and make the press sink only as deep as the edge so nothing around it shifts.
6. Check the homepage, products, company, support, legal and API pages on desktop and phone.
7. Update the saved palette preference and the project note that ruled out black + neon lime, because you now want the full game match.

## Technical details
- In `src/styles.css`, remove the `--ds-arena-color-*` and `--ds-arena-shadow-*` overrides from the `html:root` block, keeping the selector approach so vendor token order cannot change colors at hydration.
- Search `src/site.css` and route files for hardcoded hex/rgba values and replace them with `var(--ds-arena-color-*)` tokens.
- Update `theme_color`/`background_color` in the manifest and the root `theme-color` meta to the design system's background token value.
- In `src/site.css` `.btn`: remove the `:hover` translateY, and add `--ds-arena-shadow-press-*` edges to secondary/ghost (using the border-strong token). On `:active`, translateY by the edge depth (space-1) and set the shadow to none, so the button sinks into its edge. Hover gets only a slight brightness/border change. Leave the card hover lift alone.
- Update `mem://palette.md` and the AGENTS.md palette rule.
