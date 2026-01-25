# Project To-Do List: Animated 3D Portfolio

Based on the PRD, Technical Design Document, and Design Document.

## Phase 0: Project Setup & Infrastructure

- [ ] **Initialize Next.js Project**
  - [ ] App Router enabled
  - [ ] TypeScript enabled
  - [ ] Tailwind CSS configuration
  - [ ] ESLint & Prettier setup (Strict mode)
- [ ] **Install Dependencies**
  - [ ] Core: `shadcn/ui`, `lucide-react`
  - [ ] Animation: `framer-motion`
  - [ ] 3D: `three`, `@types/three`, `@react-three/fiber`, `@react-three/drei`
- [ ] **Configure Project Structure** (as per TDD)
  - [ ] Create directories: `components`, `sections`, `three`, `animations`, `hooks`, `lib`, `assets`
- [ ] **Setup Theme & Base Styles**
  - [ ] Define colors/fonts in Tailwind config
  - [ ] Create global `index.css` (reset, base styles)

## Phase 1: Core Architecture & Layout

- [ ] **Layout Components**
  - [ ] Main Layout (Header, Footer wrappers)
  - [ ] Navbar (Minimal, jump links)
  - [ ] Footer (Simple contact info)
- [ ] **Animation HOCs / Hooks**
  - [ ] Scroll Progress hook (connect scroll to animation state)
  - [ ] `prefers-reduced-motion` hook
- [ ] **3D Canvas Setup**
  - [ ] Create persistent background Canvas component
  - [ ] Implement responsive resizing logic
  - [ ] Performance settings (dpr adjustment)

## Phase 2: MVP Implementation (Hero, About, Tech, Contact)

### Hero Section

- [ ] **UI Implementation**
  - [ ] Name & One-line role
  - [ ] Layout structure
- [ ] **3D/Animation**
  - [ ] Abstract, loopable 3D object (R3F)
  - [ ] Scroll-driven position/rotation shifts
  - [ ] Intro sequence (Minimal, no blocking)

### About Section

- [ ] **UI Implementation**
  - [ ] Text content (Problem solving, adaptability)
  - [ ] Layout
- [ ] **Animation**
  - [ ] Scroll-based text reveal (staggered)
  - [ ] Light parallax effect

### Tech Stack Section

- [ ] **UI Implementation**
  - [ ] Logo grid layout
  - [ ] Tooltip/Hover state for "real-world usage" text
- [ ] **Animation**
  - [ ] Drag/Hover micro-interactions
  - [ ] Scroll depth response

### Contact Section

- [ ] **UI Implementation**
  - [ ] Email, GitHub, LinkedIn links
  - [ ] Copy-to-clipboard functionality for email
- [ ] **Accessibility**
  - [ ] Ensure keyboard navigability

## Phase 3: V1 Features (Projects, Specialties)

### Projects Section

- [ ] **UI Implementation**
  - [ ] Project Card component
  - [ ] Grid/List layout
- [ ] **Content**
  - [ ] Add project data (Title, One-line problem, Tech, Links)
- [ ] **Animation**
  - [ ] 3D depth/layering on scroll

### Other Specialties

- [ ] **UI Implementation**
  - [ ] Horizontal scroll or Stacked panels container
  - [ ] Sections: Photography, Cooking, Cybersecurity
- [ ] **Performance**
  - [ ] Lazy loading for images

## Phase 4: Polish, Performance & SEO

- [ ] **Optimization**
  - [ ] Compress 3D assets (GLTF/Draco)
  - [ ] Verify `next/image` usage
  - [ ] Audit bundle size
- [ ] **Accessibility Check**
  - [ ] Contrast ratios (AA standard)
  - [ ] Screen reader testing
  - [ ] Verify Reduced Motion behavior
- [ ] **SEO**
  - [ ] Meta tags, Title, Description
  - [ ] Open Graph tags
- [ ] **Mobile Review**
  - [ ] Test on varying screen sizes
  - [ ] Adjust 3D performance for mobile
