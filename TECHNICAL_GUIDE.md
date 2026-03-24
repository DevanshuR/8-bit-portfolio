# 🎮 Modern Retro Portfolio - Technical Implementation Guide

## Font Loading: The Complete Chain

### Step 1: Server-Side Font Loading (Next.js)
**File:** `app/layout.tsx`
```tsx
import { Inter, VT323 } from "next/font/google";

const vt323 = VT323({ 
  weight: "400", 
  subsets: ["latin"],
  variable: "--font-vt323",
  display: "swap",  // ← Prevents FOUT
});
```

**What happens:**
- Next.js downloads the VT323 font file from Google Fonts CDN at build time
- Creates a CSS variable `--font-vt323` that references the optimized font
- Injects the font definition into the HTML `<head>`
- `display: "swap"` shows system monospace while VT323 loads

### Step 2: Apply to HTML Root
**File:** `app/layout.tsx`
```tsx
<body className={`${inter.variable} ${vt323.variable} antialiased bg-[#060a0f]`}>
```

**What happens:**
- CSS variables `--font-inter` and `--font-vt323` are now available to all child elements
- `antialiased` class ensures smooth font rendering

### Step 3: Tailwind Theme Configuration
**File:** `app/globals.css`
```css
@import "tailwindcss";

@theme {
  --font-sans: var(--font-inter);
  --font-mono: var(--font-vt323);
}
```

**What happens:**
- Tailwind's `@theme` block overrides default font definitions
- `font-sans` class now uses Inter
- `font-mono` class now uses VT323 instead of system monospace

### Step 4: Fallback Guarantee
**File:** `app/globals.css`
```css
.font-mono {
  font-family: var(--font-vt323), monospace !important;
}
```

**Why this exists:**
- Acts as a safety net in case the Tailwind class system doesn't apply
- `!important` ensures it overrides any conflicting styles
- Fallback to system `monospace` if VT323 fails to load

---

## Typography Usage in Your Portfolio

### Where VT323 is Applied:

1. **Pixel Metrics (Most Prominent)**
   - Location: `page.tsx`, line 86
   - Class: `font-mono text-5xl`
   - Examples: "$120M+", "35%", "$3.6M", "8"
   - Effect: Large, crisp pixel font for maximum impact

2. **Section Tags**
   - Location: `page.tsx`, line 67
   - Class: `font-mono text-xs`
   - Examples: "Machine Learning", "RAG Pipeline", "Pricing Strategy"
   - Effect: Small pixel text, uppercase, with `pixel-border` utility

3. **Navigation Index ("Select Level_")**
   - Location: `page.tsx`, lines 23-36
   - Class: `font-mono text-3xl`
   - Hover effect: Color shift + translate
   - Effect: Retro arcade game level selection

4. **Code Tokens & Delimiters**
   - Location: Throughout `page.tsx`
   - Examples: `[1]`, `[2]`, `>`, `_` (underscore accent)
   - Effect: Punctuation styled with VT323 for authenticity

---

## Pixel-Border Utility: Architecture

### The Clip-Path Polygon (Creates Jagged Edges)

```css
clip-path: polygon(
  0 4px,                           /* Start left edge, 4px down */
  4px 4px,                         /* Move to corner point */
  4px 0,                           /* Move to top-left diagonal */
  calc(100% - 4px) 0,              /* Move across top edge */
  calc(100% - 4px) 4px,            /* Top-right diagonal */
  100% 4px,                        /* Outer edge */
  100% calc(100% - 4px),           /* Down right side */
  calc(100% - 4px) calc(100% - 4px),  /* Bottom-right diagonal */
  calc(100% - 4px) 100%,           /* Outer edge */
  4px 100%,                        /* Bottom-left corner */
  4px calc(100% - 4px),            /* Diagonal point */
  0 calc(100% - 4px)               /* Complete the loop */
);
```

**Visual Result:**
```
   ╱╲
  ╱  ╲
 │    │
 │    │
  ╲  ╱
   ╲╱
```
(Simplified representation of corner jagging)

### The Border Shadow (Creates Visible Stroke)

```css
box-shadow: 
  inset 0 0 0 2px #374151,   /* Inner border - creates depth */
  0 0 0 2px #374151;         /* Outer border - main visible stroke */
```

**Why box-shadow instead of border:**
- `border` doesn't respect `clip-path` smoothly
- `box-shadow` creates multiple border layers (inner + outer)
- Creates a more authentic "arcade screen" depth effect

**Applied To:**
- `.pixel-border` elements in your design
- Metric boxes (pixel-perfect stats display)
- Tag badges (project categorization)

---

## Snap-Scroll Configuration

### Parent Container (Main)
**File:** `page.tsx`, line 6
```tsx
<main className="h-screen w-full overflow-y-scroll snap-y snap-mandatory bg-[#060a0f] text-gray-300 font-sans scroll-smooth">
```

- `h-screen w-full`: Full viewport dimensions
- `overflow-y-scroll`: Vertical scroll enabled
- `snap-y`: Snaps on vertical axis
- `snap-mandatory`: ENFORCES snapping (no coasting between sections)
- `scroll-smooth`: Smooth scrolling animation (1-2 second transition)

### Section Anchors (Each Project)
**File:** `page.tsx`, line 50
```tsx
<section key={project.slug} id={project.slug} className="h-screen w-full snap-start flex flex-col justify-center p-8 md:p-16">
```

- `h-screen`: Each section fills viewport exactly
- `snap-start`: Each section is a snap point
- `id={project.slug}`: Enables anchor navigation (`#k-means-strategy`)

### How It Works:
1. User scrolls down → browser detects snap point
2. Page auto-snaps to nearest `snap-start` section
3. User clicks link like `[1] Using Machine Learning` → jumps to `#k-means-strategy`
4. Browser scrolls smoothly to section with matching `id`

---

## Navigation System

### Hero Section ("Select Level_")
**File:** `page.tsx`, lines 23-36

```tsx
<div className="space-y-4 border-l-4 border-[#1f2937] pl-8">
  <h3 className="text-sm font-mono text-emerald-500 uppercase tracking-widest mb-6">
    Select Level_
  </h3>
  {projectsData.map((project, index) => (
    <div key={project.slug} className="group">
      <a 
        href={`#${project.slug}`}
        className="text-3xl font-mono text-gray-400 hover:text-white transition-all hover:translate-x-2 flex items-center gap-4"
      >
        <span className="text-emerald-900 group-hover:text-emerald-400">
          [{index + 1}]
        </span>
        {project.title.split('.')[0]}
      </a>
    </div>
  ))}
</div>
```

**Features:**
- `projectsData.map()` creates a list item for each project
- `href={#${project.slug}}` links to section with matching ID
- `group-hover:` effects (color + translate) on hover
- `title.split('.')[0]` keeps title short (removes subtitle after period)

**Anchor Points:**
```
[1] Using Machine Learning → section id="k-means-strategy"
[2] Deploying GenAI → section id="genai-support-bot"
[3] Market Sizing & 0-to-1 → section id="neighborhood-charging"
[4] Multi-Tiered Monetization → section id="grid-monetization"
```

---

## Project Data Structure

**File:** `data/projects.ts`

```typescript
interface Project {
  slug: string;                    // URL anchor + React key
  title: string;                   // Displayed in hero nav + section header
  tags: string[];                  // Applied with pixel-border class
  metrics: Metric[];               // Displayed with VT323 font in callout box
  context: string;                 // "The Problem" section
  executionItems: ExecutionItem[]; // "The Execution" bullets
}

interface Metric {
  value: string;    // e.g., "$120M+", "35%"
  label: string;    // e.g., "Revenue in 12 months"
}

interface ExecutionItem {
  title: string;        // Bold heading (e.g., "K-Means Clustering:")
  description: string;  // Paragraph text
}
```

**Current Projects:**
1. `k-means-strategy` - ML-driven product roadmap
2. `genai-support-bot` - RAG-powered customer support
3. `neighborhood-charging` - Market sizing for parking charging
4. `grid-monetization` - Monetization strategy for fast-charging network

---

## Color Scheme Reference

```
Background:     #060a0f (deep blue-black)
Surface:        #0a0f14 (slightly lighter, for cards)
Border:         #374151 (gray, used in pixel-border)
Text Primary:   #ffffff (white, headings)
Text Secondary: #d1d5db (light gray, body text)
Text Tertiary:  #6b7280 (medium gray, labels)
Text Accent:    #10b981 (emerald green, CTA)
Text Dark:      #1f2937 (dark gray, subtle)
```

---

## Development Workflow

### Starting Dev Server:
```bash
npm run dev
# Starts on http://localhost:3000
# Auto-reloads on file changes
```

### Building for Production:
```bash
npm run build
npm run start
# Optimizes fonts, CSS, and JavaScript
```

### Linting:
```bash
npm run lint
# Checks for code issues
```

---

## Browser DevTools Tips

### Verifying VT323 Font:
1. Open DevTools (F12 or Cmd+Option+I)
2. Inspect an element with `font-mono` class
3. Computed Styles tab → Check "font-family"
4. Should show: `VT323, monospace`
5. Go to Network tab → Font → Should show VT323 file loaded

### Debugging Snap-Scroll:
1. Inspect `<main>` element
2. Styles tab → Search for "snap"
3. Should see: `snap-y`, `snap-mandatory`
4. Check child `<section>` elements for `snap-start`

### Verifying Pixel-Border:
1. Inspect element with `pixel-border` class
2. Styles tab → Look for `clip-path` and `box-shadow`
3. Hover over `clip-path: polygon(...)` to visualize
4. Should see jagged corners + 2px outline

---

**Next Step:** Ready for 8-bit visual assets! 🎮✨
