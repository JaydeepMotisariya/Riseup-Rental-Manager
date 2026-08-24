# Riseup Rental Manager — UI Design System

This document captures the **exact design tokens** extracted from the original prototype (`Easy Rent Manager/`). All values in the Next.js application must derive from these tokens via CSS variables; do not scatter raw values in component code.

---

## Prototype Reference

| Item | Value |
|---|---|
| Prototype framework | TanStack Start + Vite |
| shadcn/ui style | `new-york` |
| Tailwind version | v4 (CSS-first) |
| Color space | OKLCH |
| Radius base | `0.625rem` (10px) |

---

## Color Palette

All colors use the OKLCH perceptual color space for consistent lightness relationships.

### Light Mode

| Token | CSS Variable | OKLCH Value | Notes |
|---|---|---|---|
| Page background | `--background` | `oklch(0.974 0.008 92)` | Warm paper/cream |
| Primary text | `--foreground` | `oklch(0.27 0.025 168)` | Dark green-black |
| Card surface | `--card` | `oklch(0.996 0.003 95)` | Near-white |
| Card text | `--card-foreground` | `oklch(0.27 0.025 168)` | Same as foreground |
| Primary (CTA) | `--primary` | `oklch(0.4 0.085 166)` | Deep spruce green |
| Primary text | `--primary-foreground` | `oklch(0.97 0.01 100)` | Near-white |
| Secondary | `--secondary` | `oklch(0.935 0.02 150)` | Light sage green |
| Secondary text | `--secondary-foreground` | `oklch(0.32 0.05 165)` | Dark green |
| Muted surface | `--muted` | `oklch(0.945 0.012 95)` | Light warm grey |
| Muted text | `--muted-foreground` | `oklch(0.51 0.02 165)` | Medium grey-green |
| Accent | `--accent` | `oklch(0.93 0.025 140)` | Very light green |
| Accent text | `--accent-foreground` | `oklch(0.3 0.05 165)` | Dark green |
| Danger/destructive | `--destructive` | `oklch(0.55 0.2 27)` | Warm red |
| Border | `--border` | `oklch(0.902 0.014 100)` | Warm light grey |
| Input border | `--input` | `oklch(0.902 0.014 100)` | Same as border |
| Focus ring | `--ring` | `oklch(0.45 0.08 166)` | Medium green |
| Success | `--success` | `oklch(0.52 0.11 155)` | Muted green |
| Success text | `--success-foreground` | `oklch(0.32 0.08 155)` | Dark green |
| Warning | `--warning` | `oklch(0.72 0.13 75)` | Amber/yellow |
| Warning text | `--warning-foreground` | `oklch(0.45 0.1 60)` | Dark amber |
| Info | `--info` | `oklch(0.52 0.09 235)` | Muted blue |
| Info text | `--info-foreground` | `oklch(0.38 0.08 235)` | Dark blue |

### Sidebar

The sidebar uses its own independent color set — a very dark spruce green.

| Token | CSS Variable | OKLCH Value | Notes |
|---|---|---|---|
| Sidebar background | `--sidebar` | `oklch(0.24 0.035 170)` | Very dark spruce green |
| Sidebar text | `--sidebar-foreground` | `oklch(0.9 0.015 110)` | Near-white cream |
| Brand badge bg | `--sidebar-primary` | `oklch(0.72 0.12 145)` | Bright sage green |
| Brand badge text | `--sidebar-primary-foreground` | `oklch(0.2 0.03 170)` | Very dark green |
| Nav item active bg | `--sidebar-accent` | `oklch(0.32 0.04 168)` | Dark-medium green |
| Nav item active text | `--sidebar-accent-foreground` | `oklch(0.96 0.01 100)` | Near-white |
| Sidebar border | `--sidebar-border` | `oklch(1 0 0 / 8%)` | 8% white |
| Sidebar focus ring | `--sidebar-ring` | `oklch(0.72 0.12 145)` | Same as primary |

---

## Typography

### Font Families

| Role | Family | Source | CSS Variable |
|---|---|---|---|
| UI / body | `Public Sans` | Google Fonts | `--font-public-sans` → `--font-sans` |
| Display / headings | `Fraunces` | Google Fonts | `--font-fraunces` → `--font-display` |
| Numbers / mono | `IBM Plex Mono` | Google Fonts | `--font-ibm-plex-mono` → `--font-mono` |

Both `Public Sans` and `Fraunces` are loaded via `next/font/google` in `src/app/layout.tsx`. They are injected as CSS variables on the `<html>` element.

### Font Usage

| Context | Font | Weight | Class |
|---|---|---|---|
| Body text | Public Sans | 400 | default |
| Labels, captions | Public Sans | 400–500 | `text-xs`, `text-[11px]` |
| Nav group headings | Public Sans | 600 | `text-[10px] uppercase tracking-[0.14em]` |
| Page headings | Fraunces | 600 | `font-display text-2xl` |
| Card headings | Public Sans | 600 | `text-sm font-semibold` |
| Stat card values | Fraunces | 600 | `font-display text-xl` |
| Logo "Riseup" | Fraunces | 600 | `font-display text-[15px]` |
| Sub-logo "Rental Manager" | Public Sans | 500 | `text-[10px] uppercase tracking-[0.16em]` |
| Currency amounts | IBM Plex Mono | 400 | `font-mono tabular-nums` |

---

## Layout Tokens

### Sidebar
| Property | Value |
|---|---|
| Width (desktop) | `w-60` = 240px |
| Background | `bg-sidebar` |
| Main content offset | `lg:pl-60` |
| Brand area padding | `px-5 py-5` |
| Nav section padding | `px-3 py-5` |
| Nav item padding | `px-3 py-2` |
| Nav item text size | `text-[13px]` |
| Section label text | `text-[10px] font-semibold uppercase tracking-[0.14em]` |

### Page Container
| Property | Value |
|---|---|
| Max content width | `max-w-6xl` |
| Horizontal padding | `px-4 sm:px-6` |
| Vertical padding | `py-6 sm:py-8` |

### Border Radius
| Token | Computed | Usage |
|---|---|---|
| `--radius` base | `0.625rem` (10px) | Base |
| `--radius-sm` | base − 4px = 6px | Small inputs |
| `--radius-md` | base − 2px = 8px | — |
| `--radius-lg` | base = 10px | Inputs, buttons |
| `--radius-xl` | base + 4px = 14px | — |
| `--radius-2xl` | base + 8px = 18px | Cards, modals |
| `--radius-3xl` | base + 12px = 22px | — |
| `--radius-4xl` | base + 16px = 26px | — |

### Components

| Component | Key styles |
|---|---|
| Card | `rounded-2xl border border-border bg-card shadow-xs` |
| Card padding | `p-5` |
| Card header | `px-5 py-4 border-b border-border` |
| Button (primary) | `rounded-lg bg-primary text-primary-foreground h-[2.375rem] px-4` |
| Button (outline) | `rounded-lg border border-border bg-card h-[2.375rem]` |
| Button (sm) | `h-8 px-3 text-xs` |
| Input | `h-[2.375rem] rounded-lg border border-input bg-card px-3 text-sm` |
| Status badge | `rounded-full border px-2.5 py-0.5 text-[11px] font-medium` |
| Table header | `text-[11px] font-semibold uppercase tracking-wider text-muted-foreground` |
| Table cell | `px-4 py-3` |
| Stat card value | `font-display text-xl font-semibold` |
| Nav item active | `bg-sidebar-accent text-sidebar-accent-foreground rounded-lg` |

---

## Status Badge Colors

| Status | Background/Border | Text |
|---|---|---|
| Paid, Active, Completed | `bg-success/10 border-success/25` | `text-success-foreground` |
| Overdue, Late, Emergency, Terminated | `bg-destructive/10 border-destructive/25` | `text-destructive` |
| Partially Paid, In Progress, Expiring, Due | `bg-warning/15 border-warning/35` | `text-warning-foreground` |
| Sent, Ready, Scheduled, Draft | `bg-info/10 border-info/25` | `text-info-foreground` |
| Other | `bg-muted border-border` | `text-muted-foreground` |

---

## Responsive Behavior

| Breakpoint | Behavior |
|---|---|
| `< lg` (< 1024px) | Sidebar hidden; mobile top bar + drawer shown |
| `≥ lg` (≥ 1024px) | Fixed sidebar; main content offset by 240px |
| Login page | Single-column on mobile; two-column grid on lg+ |

---

## Assets

| Asset | New Location | Source |
|---|---|---|
| Auth background image | `public/images/auth-side.jpg` | `Easy Rent Manager/src/assets/auth-side.jpg` |

---

## Implementation Notes

1. All CSS variables are defined in `src/app/globals.css` and mirror the prototype exactly.
2. The `@theme inline` directive in Tailwind v4 maps `--color-*` utility classes to the CSS variables.
3. Fonts are loaded via `next/font/google` in `src/app/layout.tsx` and injected as `--font-public-sans`, `--font-fraunces`, `--font-ibm-plex-mono`.
4. Those variables feed into the `@theme` block as `--font-sans`, `--font-display`, `--font-mono`.
5. Raw color values must never be scattered in components — always reference the CSS variable tokens.
