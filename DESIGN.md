# Design System

## Theme
Ultra-premium academic engineering portfolio. It needs to look like a high-end hardware startup (like Teenage Engineering or Nothing), heavily structured, deeply analytical, and unapologetically technical.

## Color Palette
```css
:root {
  --bg: oklch(0.02 0 0);          /* Vantablack */
  --surface: oklch(0.10 0 0);     /* Deep technical gray */
  --surface-hover: oklch(0.15 0 0);
  --ink: oklch(0.98 0 0);         /* Pure stark white */
  --primary: oklch(0.60 0.22 25); /* Intense alert orange/red */
  --accent: oklch(0.80 0.15 140); /* Analytical neon green */
  --muted: oklch(0.55 0 0);       /* Slate gray */
  --border: oklch(0.20 0 0);      /* Hard structural lines */
  
  --space-xs: 8px;
  --space-sm: 16px;
  --space-md: 32px;
  --space-lg: 64px;
  --space-xl: 128px;
  --space-2xl: 200px;
}
```

## Typography
- **Display**: System sans-serif, heavy weights (700-900), incredibly tight tracking (`letter-spacing: -0.04em`).
- **Body**: System sans-serif, regular weight, 1.6 line height. Max 65ch width.
- **Data/Code**: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`. Used extensively for all analytical data, numbers, and code blocks.

## Layout & Composition
- **Multi-page architecture**: Distinct pages for Home, Architecture (Code), and Analytics.
- **Bento Grids**: Rigid, border-defined grids (`border: 1px solid var(--border)`) for displaying analytical info and challenges.
- **Asymmetry**: Giant numbers paired with tiny technical labels.
- **No Cards**: Use hard sections and sharp 0px border-radius containers.

## Components
- **Code Breakdown**: A split-pane or heavily structured vertical layout where the exact code is on the left (or top), and the explanation is directly attached to it.
- **Navigation**: A persistent, minimal top bar.
