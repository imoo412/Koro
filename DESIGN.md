---
name: Kōro
world: canon (category standard, chosen by the user)
quality_bar: [Forest, Flow / Focus Timer for Mac, Apple Clock and Fitness]
---
# Kōro design system

## Direction
The category standard, played straight: a native-feeling macOS focus app. The timer dominates the work area; progress reads at a glance.

## Shell
- Translucent left sidebar, 232 px, grouped as Focus / Progression / Détente, with Réglages at the bottom.
- Under 860 px the sidebar becomes an icon top bar.
- Settings are a side sheet of inset grouped lists.
- The floating clock pill sits at the bottom centre.

## Type
- UI: the system stack (-apple-system / SF Pro), titles 32/700 at -0.02em.
- Timer digits take their face from the chosen clock style: Geist Mono, Oswald, Quicksand, Share Tech Mono, Tilt Neon, Instrument Serif, Fredoka, Anton, Silkscreen or Special Elite.
- Clock styles change only the clock (face, digit animation, shape), never the background.

## Colour
- Neutral base: light-dark(#f5f5f7, #000) behind cards of light-dark(#fff, #1c1c1e).
- The only fixed accent is green progress (light-dark(#248a3d, #30d158)).
- Focus mode uses Apple's indigo #5e5ce6.
- The history scale has five greens: #c7ecd2, #85cf9f, #40a86b, #21794a, #0f4a2c.
- The background follows the ambience sound (scene palette SC), a gradient preset or the user's own image. When it does, --ink, --mid, --soft, --line, --card, --fill and --acc are re-derived with color-mix.

## Controls
- Segmented controls (9 px track, white raised thumb), iOS switches, pill buttons.
- The primary button is a filled ink pill, 48 px.
- Focus rings are a 3 px green outline.

## Timer shapes
- ring (Minimal), line (Flip), bars (Nixie), battery (LCD), frame (Neon), hourglass (Editorial), liquid (Rounded), box (Poster), grid (Pixel), gauge (Typewriter).
- In every shape, dragging sets the minutes.

## Illustration
- Flat authored SVG, drawn in code: an isometric garden island with 6 tree species, kawaii pets in 5 scenes, and the logo (green squircle, 270° timer arc, sprout).
- No raster assets ship.

## Motion
- Each style has its own digit transition.
- Section entrance is a 6 px rise, trees grow on a spring, and the pet breathes and hops.
- All motion stops under prefers-reduced-motion.
