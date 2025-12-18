Digital Studio — Interactive Home Page

A modern, immersive, and animation-driven homepage for a fictional digital services agency called Digital Studio.
This project focuses on high-quality UI/UX, smooth motion design, and clean front-end architecture.

 Project Overview

Digital Studio is a concept website showcasing creative digital services with an emphasis on:

Modern layout & visual polish

Smooth GSAP animations

Interactive micro-interactions

Optional Three.js cinematic hero

Performance-aware front-end practices

The goal of this project is to demonstrate senior-level front-end skills, combining design sensibility with solid engineering decisions.

 Tech Stack

Nuxt (Vue 3) — Application framework

GSAP + ScrollTrigger — Animations & scroll-based interactions

Three.js — Cinematic interactive hero background

SCSS — Scalable styling system

Vite — Fast build tooling

Implemented Sections
1. Hero Section

Large headline: “We Build Digital Experiences”

Supporting subtitle

Primary call-to-action button

Three.js interactive scene (shader-based plane + particles)

GSAP entrance animations

Subtle camera & mouse interaction

2. Services Overview

5 core services:

Web Development

UI / UX Design

Branding

Motion Graphics

3D & AR Experiences

Card-based grid layout

GSAP hover micro-interactions

Magnetic hover effect

Scroll-triggered reveal animations

SVG icon line-draw animations

3. Portfolio / Case Studies

Grid-based project showcase

Project cards include:

Thumbnail image

Title

Category

Hover overlays & motion transitions

Scroll-triggered entrance animation

4. About / Capabilities

Company philosophy & positioning

Capabilities grid

Animated counters (GSAP)

Clean two-column responsive layout

5. Testimonials Carousel

Rotating client testimonials

Smooth fade & vertical motion transitions

Auto-cycling animation using GSAP timelines

6. Call To Action (CTA)

Final conversion section

Subtle glowing button animation

Scroll-triggered reveal

Animation Overview (GSAP)

GSAP is used extensively across the project:

Hero entrance timeline

Scroll-triggered section reveals

Card hover micro-interactions

Magnetic hover effects

SVG stroke animations

Animated counters

Testimonial carousel transitions

CTA attention animation

All animations are designed to feel smooth, intentional, and non-distracting.

Theme Support

Dark / Light theme toggle

CSS variables for colors

Smooth theme transitions

SSR-safe implementation

Responsive Design

Fully responsive (desktop, tablet, mobile)

Fluid typography using clamp()

Grid layouts adapt cleanly across breakpoints

Accessibility

Semantic HTML structure

Readable contrast ratios

Motion respects prefers-reduced-motion

Clean focus states & readable typography

Performance & Optimization

Optimized images (.webp)

Deferred heavy rendering where possible

Controlled Three.js pixel ratio

GSAP animations scoped & efficient

Lighthouse optimization considered

Project Structure (Simplified)
components/
 ├─ hero/
 ├─ services/
 ├─ portfolio/
 ├─ about/
 ├─ testimonials/
 └─ cta/

composables/
 ├─ animations/
 └─ theme/

assets/
 ├─ styles/
 ├─ shaders/
 └─ images/


Each section is modular, self-contained, and animation logic is separated into composables for maintainability.

Setup Instructions
npm install
npm run dev


Build for production:

npm run build
npm run preview

Future Improvements

Case study detail pages

Advanced Three.js interactions

Reduced motion mode toggle

CMS integration

Enhanced accessibility audits

Further Lighthouse performance tuning

Author

Built as a front-end engineering & UI/UX demonstration project.

Final Note

This project was designed to reflect real-world production thinking, not just visual demos — focusing on scalability, performance, and user experience.