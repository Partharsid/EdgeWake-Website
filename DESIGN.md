# Design System

## Theme
Nighttime forest emergency — glowing embers against pitch-black woods, high-contrast, technical precision.

## Color Palette
```css
:root {
  --bg: oklch(0.04 0 0);          /* Pure deep black */
  --surface: oklch(0.12 0 0);     /* Elevated dark gray */
  --ink: oklch(0.95 0.01 250);    /* Crisp technical white with a microscopic cool tint */
  --primary: oklch(0.55 0.20 15); /* Hot ember red (anchored by seed 354.8) */
  --accent: oklch(0.70 0.15 150); /* Technical forest green */
  --muted: oklch(0.60 0.01 250);  /* Muted cool gray */
}
```

## Typography
- **Headings**: Inter, SF Pro, or system sans-serif. Extremely tight tracking (-0.04em) on massive display type.
- **Body**: System sans-serif. 1.6 line height. Max 65ch width for readability.
- **Code/Monospace**: Fira Code, JetBrains Mono, or system monospace for the technical code blocks.

## Layout & Composition
- **Asymmetric Grids**: Technical readouts next to bold typography.
- **Deep Spacing**: Massive padding (128px+) between major sections to let the technical details breathe.
- **Cards**: Flat surfaces (`--surface`) with zero blur/glassmorphism. Hard 1px borders using `--muted` at 20% opacity. Radius 8px maximum.

## Motion
- Symmetrical, crisp transitions. No bouncy spring physics.
- Hover states on technical buttons should feel instant and mechanical.
- Scroll-driven reveals should fade up slowly like a flashlight in the woods.

## Components
- **Primary Buttons**: Hot ember red background, pure white text. Sharp corners (4px radius).
- **Code Blocks**: Pure black background, inset with a 1px border.
- **Tier Cascade Graphic**: Visual timeline showing the 5 tiers.
