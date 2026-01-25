# Design Document — Anime.js‑Style Portfolio

## Purpose
This document defines the **visual, interaction, and motion design system** for the portfolio.

The site should *feel* like Anime.js:
- Scroll behaves like a **timeline driver**
- Motion is continuous and intentional
- Animations respond to user input instead of playing independently

This is a **design system**, not a list of animations.

---

## 1. Core Design Philosophy

### Guiding Principles
1. **Scroll = Timeline** (not a trigger)
2. **Motion reveals information**, never hides it
3. **User always stays in control** (no scroll hijacking)
4. **Visual rhythm > flashy effects**
5. **Performance is part of design**

Every section advances as the user scrolls, similar to how Anime.js demos scrub through animation progress.

---

## 2. Interaction Model (Key Section – Detailed)

### Scroll‑Driven Timeline Model

- The page is divided into **scroll segments**
- Each segment owns a normalized progress value: `0 → 1`
- Animation state interpolates based on progress

**Conceptual Model:**
```
scrollY → sectionProgress → animationState
```

### Characteristics
- No autoplay animations
- No blocking transitions
- Motion reverses naturally on scroll up

This creates a **responsive, tactile feel**, not a cinematic one.

---

## 3. Global Visual Language

### Color & Surface
- Neutral background
- High contrast typography
- Accent colors used sparingly for motion emphasis

### Depth & Space
- Depth suggested through:
  - Scale
  - Opacity
  - Z‑translation (light)
- True 3D reserved for hero and transitions

### Typography Motion
- Text animates with:
  - Translate + opacity
  - Slight stagger
- No type distortion effects

---

## 4. Section‑by‑Section Design

### 4.1 Hero Section (Detailed)

**Goal:** Establish identity + motion language

**Behavior:**
- Initial load shows static layout
- On first scroll:
  - Text shifts subtly
  - Background 3D element responds to scroll

**Motion Rules:**
- Slow, loopable background motion
- No entrance animation before user scrolls
- Text always readable

---

### 4.2 About / Bio (Concise)

- Scroll reveals text progressively
- Parallax depth applied lightly
- Motion supports reading flow

---

### 4.3 Tech Stack (Detailed)

**Layout:**
- Grid of logos

**Interaction:**
- Scroll drives stagger reveal
- Hover highlights individual items

**Motion Characteristics:**
- Each logo responds slightly differently to scroll
- Creates rhythm without chaos

---

### 4.4 Projects (Concise)

- Card‑based layout
- Cards animate into depth on scroll
- Click interaction takes priority over animation

---

### 4.5 Other Specialties (Concise)

- Horizontal scroll or stacked panels
- Photography & cooking are image‑forward
- Cybersecurity is concept‑forward

---

### 4.6 Contact (Concise)

- Minimal animation
- Always visible and reachable
- No motion delays

---

## 5. Motion System Rules (Key Section – Detailed)

### Easing
- Smooth ease‑in‑out curves
- No harsh springs
- Consistent easing across sections

### Timing
- Motion length tied to scroll distance
- No hardcoded durations for scroll animations

### Reversibility
- Every animation must scrub backward cleanly

---

## 6. Performance‑Aware Design

Design decisions made for performance:
- No infinite animation loops tied to scroll
- Limited number of animated elements per section
- Shared motion patterns reused across sections

Design should **degrade gracefully**, not collapse.

---

## 7. Accessibility & Reduced Motion

- Respect `prefers‑reduced‑motion`
- Replace scroll‑scrubbing with simple fades
- Preserve layout and content order

Motion is optional. Content is not.

---

## 8. Design Non‑Goals

- No scroll hijacking
- No cinematic intro sequences
- No excessive post‑processing effects
- No animation that delays access to content

---

## Final Design Note

This portfolio should feel **precise, responsive, and intentional**.

Like Anime.js, the magic is not in complexity —
it’s in **how tightly motion responds to input**.

If motion ever draws attention to itself, it has failed.