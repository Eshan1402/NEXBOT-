<div align="center">

# ⬛ NEXBOT

**Next-generation robotics, engineered for a smarter world.**

[![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev)
[![Three.js](https://img.shields.io/badge/Three.js-r170-white?style=flat-square&logo=threedotjs&logoColor=black)](https://threejs.org)
[![GSAP](https://img.shields.io/badge/GSAP-3-88ce02?style=flat-square&logo=greensock&logoColor=white)](https://greensock.com/gsap)
[![License](https://img.shields.io/badge/License-MIT-a855f7?style=flat-square)](LICENSE)

---

*A dark, sci-fi themed product website for the fictional NEXBOT robotics brand — featuring 3D animations, a floating AI chatbot, scroll-triggered effects, and a fully responsive layout.*

</div>

---

## ✨ Features

| Feature | Description |
|---|---|
| 🤖 **3D Robot Scene** | Interactive Three.js robot rendered in real-time on the hero section |
| 💬 **NX-7 AI Chatbot** | Floating smart assistant with knowledge base, typing animations & suggestion chips |
| 🌌 **Particle Field** | Animated WebGL particle system as a dynamic hero background |
| 📜 **GSAP Animations** | Scroll-triggered word reveals, counter animations, and parallax effects |
| 🖱️ **Custom Cursor** | Magnetic ring cursor with hover-expand effect (desktop only) |
| 🖼️ **Gallery** | Tilt-on-hover image gallery with overlay captions |
| 💌 **Contact Form** | Styled, accessible contact section with social links |
| 📱 **Fully Responsive** | Mobile-first layout with adaptive navigation |
| ⚡ **Vite + HMR** | Lightning-fast dev server and hot module replacement |

---

## 🗂️ Project Structure

```
GadgetWebsite/
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   └── images/            # Gallery assets
│       ├── gallery1.png … gallery6.png
├── src/
│   ├── components/
│   │   ├── 3d/
│   │   │   ├── NexbotRobot.jsx    # Three.js procedural robot mesh
│   │   │   ├── ParticleField.jsx  # WebGL particle system
│   │   │   └── RobotScene.jsx     # Canvas wrapper + camera
│   │   ├── sections/
│   │   │   ├── HeroSection.jsx
│   │   │   ├── AboutSection.jsx
│   │   │   ├── ProductsSection.jsx
│   │   │   ├── TechnologySection.jsx
│   │   │   ├── GallerySection.jsx
│   │   │   ├── TestimonialsSection.jsx
│   │   │   └── ContactSection.jsx
│   │   └── ui/
│   │       ├── Navbar.jsx
│   │       ├── Loader.jsx
│   │       ├── CustomCursor.jsx
│   │       ├── GlowButton.jsx
│   │       └── RoboChat.jsx       # ← AI Chatbot
│   ├── App.jsx
│   ├── index.css          # Global design tokens & all component styles
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/Eshan1402/NEXBOT-.git
cd NEXBOT-

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

The site will be live at **http://localhost:5173** with hot module replacement enabled.

### Build for Production

```bash
npm run build       # Outputs to /dist
npm run preview     # Preview the production build locally
```

---

## 🤖 NX-7 AI Chatbot

The floating **NX-7 Assistant** chatbot lives in [`src/components/ui/RoboChat.jsx`](src/components/ui/RoboChat.jsx).

**Capabilities:**

- 🧠 Pattern-matched knowledge base covering products, pricing, AI tech, battery, safety, warranty, shipping & more
- ⌨️ Animated 3-dot typing indicator with randomised delay
- 💡 Suggestion chips for zero-friction onboarding
- ✨ Bold markdown rendering (`**text**`) inside messages
- 📱 Fully responsive — adapts to mobile viewports
- 🔔 Pulse-ring animation on the trigger button to draw attention

**To extend the knowledge base**, add entries to the `KB` array at the top of `RoboChat.jsx`:

```js
{
  patterns: ['keyword1', 'keyword2'],
  reply: "Your custom response here. Supports **bold** text.",
}
```

---

## 🎨 Design System

All design tokens live in CSS custom properties at the top of [`src/index.css`](src/index.css).

| Token | Value | Usage |
|---|---|---|
| `--bg-primary` | `#000000` | Page background |
| `--accent` | `#ffffff` | Primary accent / white |
| `--cyan` | `#d4d4d4` | Secondary highlight |
| `--emerald` | `#a3a3a3` | Tertiary / muted |
| `--border-dim` | `rgba(255,255,255,0.08)` | Subtle borders |
| `--border-glow` | `rgba(255,255,255,0.22)` | Hover borders |

**Typography stack:**
- Headlines → `Syne` (800 weight)
- Body → `Inter`
- UI labels → `Outfit`
- Monospace / codes → `JetBrains Mono`

---

## 📦 Tech Stack

| Layer | Library |
|---|---|
| Framework | React 19 |
| Build tool | Vite 8 |
| 3D graphics | Three.js + `@react-three/fiber` |
| Animations | GSAP 3 (ScrollTrigger) |
| Linting | Oxlint |
| Styling | Vanilla CSS (custom properties) |

---

## 📸 Sections

1. **Hero** — Full-viewport 3D robot scene with animated particle field and word-reveal headline  
2. **About** — Mission statement with animated stat counters  
3. **Products** — Card grid showcasing NX-7, NX-12, NX-3 & NX-20 models  
4. **Technology** — Four-column stat grid with scroll-triggered counters  
5. **Gallery** — Tilt-hover photo grid with overlay captions  
6. **Testimonials** — Auto-scrolling marquee + quote cards  
7. **Contact** — Two-column contact form + info panel  

---

## 🛠️ Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Production build to `/dist` |
| `npm run preview` | Locally preview production build |
| `npm run lint` | Run Oxlint on the source |

---

## 📄 License

This project is open-source under the **MIT License**. Feel free to fork, modify, and use it for your own projects.

---

<div align="center">

Made with ☕ and a lot of `rgba(139, 92, 246, 0.x)` by **Eshan Saxena**

</div>
