# Product Requirements Document (PRD)

## Project Title
**Animated 3D Portfolio Website**

## Owner
Personal Portfolio – Front-end / Full-stack Internship Focus

## Primary Goal
Get hired as a **Front-end Developer / Full-stack Intern** by clearly demonstrating:
- Strong UI/UX judgment
- Modern front-end skills
- Performance-aware use of animation and 3D

## Secondary Goal
Visually stand out from typical portfolios without sacrificing clarity, speed, or usability.

---

## 1. Vision & Product Philosophy

This portfolio is **not a tech demo**.

It is a **conversion-focused personal product** that uses animation and 3D as a differentiator — not as the core message.

**Design philosophy:**
- Minimal, premium visual language
- Creative and playful motion
- Serious intent and professional restraint

Every animation must earn its existence.

---

## 2. Target Audience

### Primary Persona: Recruiters / Hiring Managers
- Limited time
- Skim-heavy behavior
- Evaluate clarity, polish, and taste
- Care more about decision-making than technical flexing

### Secondary Persona: Senior Engineers (optional)
- Notice performance decisions
- Appreciate clean abstractions
- Value intent over complexity

---

## 3. Success Metrics

The product is considered successful if:

- Visitor understands **who you are and what you do within 10 seconds**
- Site remains usable and smooth on:
  - Desktop: **~60 FPS**
  - Mobile: **30–60 FPS acceptable**
- Time to interactive:
  - Desktop: **< 3 seconds**
  - Mobile: **< 4 seconds**
- Contact section is reachable within **2 interactions**

### Failure Conditions
- Long intro animations
- Hidden or confusing navigation
- 3D blocking text or interaction
- Heavy load times caused by visuals

---

## 4. Brand & Tone

### Brand Attributes
- Minimal
- Premium
- Creative
- Playful (through motion, not copy)

### Branding Rules
- Minimal name exposure (hero + footer only)
- No loud self-promotion
- Let interaction quality imply competence

---

## 5. Information Architecture

The site follows a **scroll-driven storytelling model** with optional navigation jumps.

### Core Sections
1. Hero / Identity
2. About / Bio
3. Tech Stack
4. Projects
5. Other Specialties
6. Contact

Scroll is the primary narrative driver.
User always retains control.

---

## 6. Feature Requirements

### 6.1 Hero Section

**Purpose:** Immediate identity + visual tone

**Requirements:**
- Name (subtle, non-dominant)
- One-line role description
- Ambient 3D element (core identity)

**3D Guidelines:**
- Abstract visuals (no characters or avatars)
- Slow, loopable motion
- GPU-friendly materials
- Text readability is sacred

**Anti-requirements:**
- No forced intro animation
- No cinematic fly-throughs
- No blocking loaders

---

### 6.2 About / Bio

**Purpose:** Establish intent and thinking

**Content:**
- 3–4 line maximum paragraph
- Focus on:
  - Problem-solving
  - Learning adaptability
  - Interest in systems & architecture (subtle)

**Animation:**
- Scroll-based reveal
- Light parallax only
- No dominant 3D elements

---

### 6.3 Tech Stack

**Purpose:** Demonstrate credibility without buzzwords

**Structure:**
- Grid of technology logos
- Each logo reveals:
  - Technology name
  - One-line real-world usage

**Animation:**
- Hover micro-interactions
- Light depth response on scroll

**Anti-requirements:**
- No walls of text
- No unexplained jargon

---

### 6.4 Projects Section (Cards Only)

**Purpose:** Proof of execution

**Card Requirements:**
- Project name
- One-line problem statement
- Tech used
- Optional links (GitHub / Live Demo)

**Animation:**
- Cards placed in layered depth or light 3D space
- Must remain readable at all times

**Strict Rule:**
> If a project needs more than one sentence to explain, the card design failed.

---

### 6.5 Other Specialties

**Purpose:** Show personality and range

**Included Areas:**
- Photography (image-driven)
- Cooking (image-driven)
- Cybersecurity (concept-driven)

**Presentation:**
- Horizontal scroll or stacked panels
- Images lazy-loaded
- Cybersecurity presented through concepts, not tools

---

### 6.6 Contact Section

**Purpose:** Conversion

**Requirements:**
- Email
- GitHub
- LinkedIn
- Optional minimal contact form

**Rules:**
- Always reachable
- No animation delays
- No gimmicks

---

## 7. 3D & Animation Architecture

### Core Principles
- Motion supports comprehension
- Fewer scenes, reused intelligently
- Animation decoupled from content

### Performance Budgets
- Minimal draw calls
- Shared geometries and materials
- Avoid real-time shadows unless critical

### Mobile Strategy
- Same experience, reduced complexity
- Lower render resolution
- Disable expensive post-processing

---

## 8. Accessibility Strategy

**Priority Level:** Medium–High

Requirements:
- Respect `prefers-reduced-motion`
- AA contrast minimum
- Keyboard-accessible core navigation

Animations must degrade gracefully.

---

## 9. Technical Constraints (Abstract)

(To be finalized with a separate Tech Stack Document)

Guiding rules:
- Component isolation
- Controlled scene lifecycle
- Scroll animations throttled and optimized
- Clean separation between content and motion

---

## 10. Risks & Mitigations

### Risk: Over-engineered 3D
**Mitigation:** Single reusable scene

### Risk: Recruiter confusion
**Mitigation:** Content visible before animation

### Risk: Mobile performance issues
**Mitigation:** Aggressive quality scaling

### Risk: Tool-driven design artifacts
**Mitigation:** Manual hierarchy and pacing review

---

## 11. Release Roadmap

### MVP
- Hero
- About
- Tech Stack
- Contact

### Version 1
- Projects
- Other Specialties

### Version 2 (Optional)
- Advanced transitions
- Easter-egg interactions

---

## Final Note

This portfolio should communicate **taste, restraint, and intent**.

Impressive visuals are useless if clarity is lost.
The goal is not to amaze — the goal is to get hired.

