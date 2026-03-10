# Counter & Form Handling

A React application built with functional components and hooks, featuring a Counter and a Contact Form with smooth GSAP animations.

---

## Features

### Counter
- Increment, Decrement, and Reset buttons
- **Step Selector** — count by ×1, ×5, or ×10
- **Status badge** — Neutral / Positive / Negative (color-coded)
- **Stats panel** — Total Changes, Absolute Value, Recent History tags
- GSAP spring/elastic animations on every interaction

### Contact Form
- Full Name (with live character counter) and Email Address fields
- SVG icons inside inputs
- **Validation** — empty field and email format checks
- Real-time inline error messages with slide-in animation
- Button shake animation on failed submission
- **Success banner** with spring-pop animation after submit
- Privacy note and feature chips (Private & Secure · Fast Response · No Spam)

---

## Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI — functional components only |
| React Hooks (`useState`, `useEffect`, `useRef`) | State & lifecycle management |
| GSAP | Animations |
| Vite | Dev server & build tool |
| Vanilla CSS | Styling |

---

## Project Structure

```
src/
├── App.jsx               # Root — renders Counter + Form
├── App.css               # Global layout, header, light theme
└── components/
    ├── Counter.jsx       # Counter logic + GSAP animations
    ├── Counter.css       # Counter styles
    ├── Form.jsx          # Form logic + validation + GSAP animations
    └── Form.css          # Form styles
```

---

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Start the dev server
```bash
# Standard (may fail if folder name contains &)
npm run dev

# Recommended on Windows with special characters in folder name
node "node_modules\vite\bin\vite.js" --port 5173
```

### 3. Open in browser
```
http://localhost:5173
```

---

## Color Theme

| Token | Color |
|---|---|
| Background | `#f4f4f5` |
| Panel / Card | `#ffffff` |
| Input background | `#fafafa` |
| Border | `#e4e4e7` |
| Heading | `#09090b` |
| Body text | `#18181b` |
| Labels | `#52525b` |
| Placeholder | `#a1a1aa` |
| Primary button | `#18181b` + white text |
| Error | `#ef4444` |
| Success | `#16a34a` |

---

## GSAP Animations

| Trigger | Animation |
|---|---|
| Page load | Staggered fade + slide-up for header → panels |
| Counter mount | Title, number, step row, buttons stagger in |
| Number change | Scale punch (`back.out`) |
| Reset | Elastic spin snap |
| Button click | Bounce press feedback |
| Form mount | Header, divider, fields, button stagger in |
| Error messages | Slide in from left |
| Validation fail | Button keyframe shake |
| Success banner | Spring pop (`back.out(1.5)`) |
