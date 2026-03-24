# 🎮 Visual Layout & Asset Placement Guide

## Portfolio Structure Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    HERO SECTION                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Devanshu Rastogi                                   │   │
│  │  Product management and go-to-market strategy...   │   │
│  │  Seattle, WA • MBA Candidate @ UW Foster (2027)    │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                              │
│  ┌─ SELECT LEVEL_ ────────────────────────────────────┐   │
│  │  [1] Using Machine Learning                        │   │
│  │  [2] Deploying GenAI                              │   │
│  │  [3] Market Sizing & 0-to-1                       │   │
│  │  [4] Multi-Tiered Monetization                    │   │
│  └────────────────────────────────────────────────────┘   │
│                                                              │
│  ↓ SCROLL TO BEGIN (bouncing animation)                    │
└─────────────────────────────────────────────────────────────┘
                          ⬇ SCROLL
┌─────────────────────────────────────────────────────────────┐
│             PROJECT SECTION (Repeats 4x)                   │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  [Machine Learning]  [0-to-1]  [Product Strategy]  │   │
│  │  └─ PIXEL-BORDERED TAGS ──────────────────────┘   │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                              │
│  Using Machine Learning to Define a 7-Year Roadmap.       │
│                                                              │
│  ┌─ METRICS ─────────────┐  ┌─ CONTENT ─────────────┐   │
│  │  $120M+               │  │  THE PROBLEM:          │   │
│  │  Revenue in 12mo      │  │  Lorem ipsum dolor... │   │
│  │ ╱╲                    │  │                        │   │
│  │╱  ╲ 58%               │  │  THE EXECUTION:        │   │
│  │    ╲ Share of Total   │  │  > Title: Description  │   │
│  │     ╲ Revenue         │  │  > Title: Description  │   │
│  │      ╲                │  │  > Title: Description  │   │
│  │        8              │  └────────────────────────┘   │
│  │        Personas       │                                 │
│  │        Validated      │                                 │
│  │ ────────────────────  │  (VT323 Font + Emerald #10b981)│
│  │ PIXEL-BORDERED BOX    │                                 │
│  └─────────────────────┘                                   │
│                                                              │
└─────────────────────────────────────────────────────────────┘
                          ⬇ SCROLL
┌─────────────────────────────────────────────────────────────┐
│        (PROJECT 2, 3, 4 - Same structure)                 │
└─────────────────────────────────────────────────────────────┘
```

---

## Asset Placement Opportunities

### 1. Hero Section Background (Full-Screen)

**Location:** `app/page.tsx` line 6 - `<main>` element  
**Current:** `bg-[#060a0f]`  
**Size:** 100vw × 100vh (responsive)

```
┌──────────────────────────────────────┐
│  [OPTIONAL: Pixel grid or scanlines] │
│  Background fills entire viewport    │
│  Can have subtle animated effect     │
└──────────────────────────────────────┘
```

**Implementation:**
```tsx
<main className="h-screen w-full overflow-y-scroll snap-y snap-mandatory bg-[#060a0f] relative">
  {/* Optional: Add background SVG or use CSS */}
  <div className="fixed inset-0 pointer-events-none opacity-5">
    {/* Pixel grid SVG or scanline pattern */}
  </div>
  {children}
</main>
```

**Recommended Assets:**
- Subtle vertical scanline pattern (repeating-linear-gradient)
- Faint pixel grid overlay
- Optional CRT tube vignette

---

### 2. Project Tags (Small Badges)

**Location:** `app/page.tsx` line 67 - Project tag spans  
**Current:** `pixel-border text-xs`  
**Size:** ~120-160px wide × ~24px tall

```
┌─────────────────────────┐
│ Machine Learning        │
│ (pixel-bordered badge)  │
└─────────────────────────┘
```

**Multiple Tags Per Project:**
- K-Means: Machine Learning, 0-to-1, Product Strategy
- GenAI: GenAI, RAG Pipeline, Scaling Operations
- Neighborhood: Market Sizing, 0-to-1, Hardware Strategy
- Grid: Pricing Strategy, Monetization, Data Analytics

**Implementation:** Already has `pixel-border` class  
**Optional Enhancements:**
- Add small icon to left of text
- Add corner bracket graphics (⌐ style)
- Add pixel art corner markers

```tsx
<span className="bg-[#0a0f14] pixel-border text-xs px-3 py-1 text-gray-400 font-mono uppercase tracking-wider relative">
  {/* Optional: Add icon or decoration */}
  <span className="mr-2">🎮</span> {/* or use actual SVG icon */}
  {tag}
</span>
```

---

### 3. Metric Box Container (Large, Prominent)

**Location:** `app/page.tsx` line 77 - Metrics container  
**Current:** `pixel-border p-8`  
**Size:** ~300px wide × ~350px tall (on desktop)

```
┌─────────────────────────────────┐
│  $120M+                         │
│  Revenue in 12 months           │
│                                 │
│  58%                            │
│  Share of total revenue         │
│                                 │
│  8                              │
│  Personas Validated             │
│  ║  PIXEL-BORDERED BOX  ║      │
└─────────────────────────────────┘
```

**Multiple Boxes Per Portfolio (4 total):**
- One per project section
- Each displays 3 key metrics
- Font: VT323 for numbers

**Current Styling:** `pixel-border` + `p-8` + `space-y-8`  
**Optional Enhancements:**
- Background texture (subtle noise)
- Corner brackets or decorative elements
- Optional gauge/progress bar graphics
- LED-style indicator lights

```tsx
<div className="md:col-span-4 space-y-8 bg-[#0a0f14] pixel-border p-8 shadow-2xl relative">
  {/* Optional: Add decorative corner brackets */}
  <div className="absolute top-2 left-2 text-emerald-500 opacity-50">╔</div>
  <div className="absolute top-2 right-2 text-emerald-500 opacity-50">╗</div>
  <div className="absolute bottom-2 left-2 text-emerald-500 opacity-50">╚</div>
  <div className="absolute bottom-2 right-2 text-emerald-500 opacity-50">╝</div>
  
  {/* Existing metrics content */}
</div>
```

---

### 4. Project Title Decoration (Optional Header Icon)

**Location:** `app/page.tsx` line 71 - Project title section  
**Current:** Just text, no decorations

```
┌─────────────────────────────────┐
│  [Icon] Using Machine Learning  │
│         to Define Roadmap       │
└─────────────────────────────────┘
```

**Implementation:**
```tsx
<header className="mb-12">
  <div className="flex items-center gap-4 mb-6">
    <img src="/assets/icons/ml.png" alt="" className="w-8 h-8" />
    <h2 className="text-white text-4xl md:text-5xl font-bold">
      {project.title}
    </h2>
  </div>
  {/* Existing tags */}
</header>
```

**Recommended Icons:**
- K-Means: Neural network / cluster nodes
- GenAI: AI head / robot / chat bubble
- Neighborhood: Charging station / building
- Grid: Electricity / network grid

---

### 5. Hero Navigation Decorations (Optional)

**Location:** `app/page.tsx` line 32 - Navigation menu items  
**Current:** `[1]`, `[2]`, etc.

```
┌──────────────────────────────────┐
│ SELECT LEVEL_                    │
│ [1] ❖ Using Machine Learning     │
│ [2] ◆ Deploying GenAI           │
│ [3] ■ Market Sizing & 0-to-1    │
│ [4] ◊ Multi-Tiered Monetization │
└──────────────────────────────────┘
```

**Implementation:**
```tsx
{projectsData.map((project, index) => (
  <a href={`#${project.slug}`}>
    <span className="text-emerald-900 group-hover:text-emerald-400">
      [{index + 1}]
    </span>
    {/* Optional: Add pixel art icon */}
    <img 
      src={`/assets/icons/project-${index + 1}.png`} 
      alt="" 
      className="w-4 h-4 inline-block mx-2"
    />
    {project.title.split('.')[0]}
  </a>
))}
```

---

### 6. Scroll Indicator Enhancement (Optional)

**Location:** `app/page.tsx` line 42 - Bounce animation

```
Current:  ↓ SCROLL TO BEGIN
Enhanced: ▼ 8-BIT PIXEL ARROW ▼ (animated)
```

**Implementation:**
```tsx
<div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-gray-600 font-mono text-sm uppercase">
  {/* Option 1: Use emoji */}
  🕹️ Scroll to Begin
  
  {/* Option 2: Use pixel art SVG */}
  <svg className="w-4 h-4 animate-pulse">
    {/* Custom pixel arrow */}
  </svg>
</div>
```

---

## CSS Effects for Assets

### Scanline Effect (Background)
```css
.scanlines {
  background-image: repeating-linear-gradient(
    0deg,
    rgba(0, 0, 0, 0.15),
    rgba(0, 0, 0, 0.15) 1px,
    transparent 1px,
    transparent 2px
  );
}
```

### CRT Tube Vignette
```css
.crt-vignette {
  box-shadow: inset 0 0 60px rgba(0, 0, 0, 0.5);
  border-radius: 2%;
}
```

### Glow Effect
```css
.neon-glow {
  filter: drop-shadow(0 0 8px rgba(16, 185, 129, 0.4));
}
```

### Pixelated Images
```css
.pixel-art {
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}
```

### LED Light
```css
.led-light {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 4px #10b981;
}
```

---

## Asset Directory Structure (Recommended)

```
public/
├── assets/
│   ├── backgrounds/
│   │   ├── scanlines.svg
│   │   ├── grid.svg
│   │   └── vignette.svg
│   ├── icons/
│   │   ├── ml.svg          (K-Means icon)
│   │   ├── genai.svg       (GenAI icon)
│   │   ├── charging.svg    (Neighborhood icon)
│   │   └── grid.svg        (Monetization icon)
│   ├── decorations/
│   │   ├── corner-bracket.svg
│   │   ├── pixel-arrow.svg
│   │   └── led-light.svg
│   └── textures/
│       ├── noise.png
│       ├── dots.png
│       └── lines.png
```

---

## Color Palette for Assets

```
Primary Colors:
- Background: #060a0f (Deep blue-black)
- Surface: #0a0f14 (Slightly lighter)
- Accent Green: #10b981 (Emerald - for highlights)
- Accent Gray: #374151 (For borders)

Text Colors:
- Primary: #ffffff (White - headings)
- Secondary: #d1d5db (Light gray - body)
- Tertiary: #6b7280 (Medium gray - labels)
- Dark: #1f2937 (Dark gray - subtle)

Hover/Active:
- Hover Accent: #34d399 (Lighter emerald)
- Dark Accent: #059669 (Darker emerald)
```

---

## Implementation Priority

### Phase 1 (High Impact)
1. ✅ Font rendering (COMPLETE)
2. ✅ Pixel-border styling (COMPLETE)
3. ⏳ Metric box corner decorations
4. ⏳ Project tag icons

### Phase 2 (Medium Impact)
5. ⏳ Hero section background effect
6. ⏳ Project section title icons
7. ⏳ Navigation menu decorations

### Phase 3 (Polish)
8. ⏳ Scrollbar styling (if custom)
9. ⏳ Hover animations
10. ⏳ Micro-interactions (tooltips, etc.)

---

## Testing Checklist for Assets

- [ ] Assets render at all screen sizes (sm, md, lg, xl)
- [ ] Assets don't slow down performance (<100KB each)
- [ ] Assets have proper alt text (accessibility)
- [ ] Assets use Next.js Image component (optimization)
- [ ] SVG assets are optimized (svgo)
- [ ] PNG assets are compressed (tinypng)
- [ ] Animations are smooth (60fps)
- [ ] No layout shift when assets load (CLS)

---

**Ready to add 8-bit visual assets! 🎮✨**
