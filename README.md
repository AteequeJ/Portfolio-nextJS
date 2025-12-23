# Interactive Portfolio

A fully responsive, high-performance interactive portfolio website with smooth transitions and visually rich animations.

## 🚀 Features

- **3D Animations**: Three.js powered 3D graphics with React Three Fiber
- **Smooth Scrolling**: Lenis for buttery-smooth scroll experience
- **Custom Cursor**: Magnetic cursor with trailing effects
- **Audio Reactivity**: Background music that responds to scroll velocity
- **Framer Motion**: Smooth page transitions and micro-animations
- **Responsive Design**: Works beautifully on all devices

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **3D Graphics**: Three.js + React Three Fiber + Drei
- **Animations**: Framer Motion + GSAP
- **Scroll**: Lenis
- **Audio**: Howler.js
- **Styling**: CSS Modules
- **Language**: TypeScript

## 📦 Installation

```bash
npm install
```

## 🎵 Audio Setup

To enable background music:
1. Add your audio file to `public/audio/background.mp3`
2. The music will automatically react to scroll velocity

## 🎨 Customization

### Colors
Edit `src/app/globals.css` to change the color scheme:
```css
--bg-color: #050505;
--primary-color: #00f0ff;
--secondary-color: #7000ff;
```

### Content
- **Hero**: Edit `src/components/sections/Hero.tsx`
- **About**: Edit `src/components/sections/About.tsx`
- **Projects**: Edit `src/components/sections/Projects.tsx`
- **Contact**: Edit `src/components/sections/Contact.tsx`

## 🚀 Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## 📝 Build

```bash
npm run build
npm start
```

## 🎯 Performance

- Optimized 3D rendering
- Lazy loading for heavy components
- Smooth 60fps animations
- Minimal bundle size

## 📄 License

MIT
