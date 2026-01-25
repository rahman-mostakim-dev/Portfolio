# Technical Design Document (TDD)

## Project
Animated 3D Portfolio Website

## Purpose of This Document
This document defines the **technical architecture, stack, and engineering constraints** for the portfolio described in the PRD. It exists to:
- Prevent over-engineering
- Enforce performance discipline
- Keep animation and 3D maintainable
- Communicate engineering intent clearly (for reviewers and future you)

This is a **production-minded portfolio**, not an experimental sandbox.

---

## 1. Core Engineering Principles

1. **Clarity over cleverness**
2. **Performance is a feature**
3. **Animation is progressive enhancement**
4. **Content must never depend on 3D to exist**
5. **Everything should degrade gracefully**

Any technical decision that violates these principles is invalid.

---

## 2. Tech Stack (Opinionated & Justified)

### Framework & Runtime
- **Next.js (App Router)**
  - Server Components for static content
  - Client Components only where animation or interaction is required
  - Built-in routing, code-splitting, and SEO

- **React (18+)**
  - Component-driven UI
  - Hooks-based state and lifecycle control

---

### Styling & UI
- **Tailwind CSS**
  - Utility-first for speed and consistency
  - Design tokens via Tailwind config

- **ShadCN UI**
  - Accessible base components
  - Used sparingly (forms, buttons, cards)
  - Customized to avoid "template look"

---

### 3D & Animation

- **Three.js**
  - Low-level WebGL control
  - Used indirectly via React Three Fiber

- **React Three Fiber (R3F)**
  - Declarative 3D scene management
  - React-friendly lifecycle control

- **@react-three/drei**
  - Helpers (cameras, loaders, controls)
  - Use only what is necessary

- **Framer Motion**
  - UI and layout animations
  - Scroll-driven section transitions

- **Framer Motion + R3F Bridge (manual)**
  - Motion values drive scene parameters
  - No direct scroll listeners inside Three.js

---

### State & Logic
- **React Context (minimal use)**
  - Global UI state (theme, reduced motion)

- **Local Component State**
  - Preferred over global stores

> No Redux, Zustand, or heavy state libraries unless a real need appears.

---

### Media & Assets
- **Next.js Image**
  - Photography & cooking images
  - Automatic optimization and lazy loading

- **GLTF / DRACO compressed models**
  - Mandatory compression for 3D assets

- **SVGs for icons and logos**
  - Inline where interaction is required

---

### Tooling & Quality
- **TypeScript**
  - Strict mode enabled
  - Explicit typing for animation-related logic

- **ESLint + Prettier**
  - Consistent formatting
  - Prevent common React and performance pitfalls

---

### Deployment & Hosting
- **Vercel**
  - Optimized for Next.js
  - Automatic previews
  - Edge-ready by default

---

## 3. Application Architecture

### High-Level Structure

- `app/` – Next.js routing & layout
- `components/` – UI components
- `sections/` – Page-level sections (Hero, About, etc.)
- `three/` – 3D scene logic
- `animations/` – Framer Motion configs
- `hooks/` – Custom hooks
- `lib/` – Utilities and constants
- `assets/` – Static assets

---

## 4. Rendering Strategy

### Server vs Client

- **Server Components**
  - Static text content
  - SEO-relevant sections

- **Client Components**
  - Animations
  - 3D scenes
  - Scroll interactions

**Rule:**
> If a component does not animate or interact, it should not be a client component.

---

## 5. Animation System Design

### Scroll-Driven Animation
- Centralized scroll progress handler
- Motion values shared with UI and 3D
- Throttled updates

### Reduced Motion Handling
- Detect `prefers-reduced-motion`
- Disable non-essential animations
- Replace with opacity and transform transitions

---

## 6. 3D Scene Architecture

### Scene Rules
- Prefer **one persistent scene**
- Reuse geometries and materials
- No scene recreation on route change

### Camera
- Controlled programmatically
- No user orbit controls by default

### Lighting
- Static lights preferred
- Avoid real-time shadows unless necessary

---

## 7. Performance Budgets

### Targets
- First Contentful Paint: < 2s
- Time to Interactive: < 3s (desktop)
- Main thread blocking: minimal

### Constraints
- Avoid post-processing pipelines
- Limit texture resolution
- Lazy-load 3D assets

---

## 8. Mobile Optimization Strategy

- Lower DPR for canvas
- Disable expensive effects
- Reduce geometry complexity
- Maintain same narrative structure

Mobile should feel intentional, not broken.

---

## 9. Accessibility Implementation

- Respect `prefers-reduced-motion`
- Keyboard-accessible navigation
- Semantic HTML outside canvas
- ARIA only where necessary

---

## 10. Risks & Technical Safeguards

### Risk: 3D dominates CPU/GPU
**Safeguard:** Hard performance budgets

### Risk: Animation logic becomes unmaintainable
**Safeguard:** Centralized animation configs

### Risk: AI-generated code bloat
**Safeguard:** Manual pruning and review

---

## 11. Engineering Non-Goals

- No physics engines
- No multiplayer or real-time data
- No backend beyond contact handling
- No unnecessary abstractions

---

## Final Engineering Note

This stack is intentionally **boring where it should be** and **expressive where it matters**.

A recruiter should see restraint, not excess.

The goal is not to show how much you know —
it is to show **you know what to avoid**.