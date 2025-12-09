# Orv Portfolio Website

A modern, interactive portfolio website built with React, TypeScript, and advanced web technologies. Features a terminal-inspired design with smooth animations and professional styling.

## 🚀 Features

- **Terminal-Inspired Design**: Modern terminal aesthetic with typing animations
- **Smooth Animations**: Powered by Framer Motion and GSAP
- **Responsive Design**: Fully responsive across all devices
- **Interactive Elements**: Terminal playground, typing sounds, background music
- **Professional Sections**: About, Skills, Projects, Contact sections
- **Customizable Content**: All content managed through `src/content.ts`

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion, GSAP, ScrollTrigger
- **Smooth Scrolling**: Lenis
- **Audio**: Custom typing sounds and background music

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── AboutSection.tsx
│   ├── SkillsSection.tsx
│   ├── ProjectsSection.tsx
│   ├── ContactSection.tsx
│   ├── BootScreen.tsx
│   ├── HeroTerminal.tsx
│   ├── BackgroundMusic.tsx
│   ├── TerminalPlayground.tsx
│   └── ...
├── content.ts          # All customizable content
├── App.tsx            # Main application component
├── main.tsx           # React entry point
└── index.css          # Global styles and Tailwind
```

## 🎨 Design Features

- **Glass Morphism**: Modern glass effects and blur
- **Gradient Backgrounds**: Dynamic animated gradients
- **Terminal Headers**: macOS-style terminal windows
- **Progress Bars**: Animated skill progress indicators
- **Hover Effects**: Smooth hover animations
- **Particle System**: Floating animated particles

## 🚀 Getting Started

### Prerequisites

    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
