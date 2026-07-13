# Orv Portfolio

A modern, performance-optimized portfolio website built with React and TypeScript. Features a clean terminal-inspired design with smooth animations and a fully responsive layout.

## Overview

This portfolio showcases professional work, skills, and projects with an emphasis on performance and user experience. Built with modern web technologies and best practices.

## Tech Stack

- **Framework:** React 19 with TypeScript
- **Build Tool:** Vite 7
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion, GSAP with ScrollTrigger
- **Smooth Scrolling:** Lenis
- **Icons:** Lucide React
- **Testing:** Vitest, React Testing Library

## Features

- Terminal-inspired UI with macOS-style window headers
- Smooth scroll animations and transitions
- Fully responsive design (mobile, tablet, desktop)
- Performance optimized with lazy loading and code splitting
- Accessible components with ARIA labels
- SEO-friendly structure
- Background music with controls
- Project showcase with detailed information

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone https://github.com/ItsOrv/Orv-Site.git
cd Orv-Site

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run test     # Run tests
npm run deploy   # Deploy to GitHub Pages
```

## 🏗️ Project Structure

```
src/
├── components/     # React components
├── data/          # Project data
├── types/         # TypeScript types
├── test/          # Test files
├── App.tsx        # Main app component
└── content.ts     # Content configuration
```

## 🎨 Customization

All content is managed in `src/content.ts`. Edit this file to customize:
- Profile information
- Skills and projects
- Contact details
- Section content

## 📄 License

MIT

---

Built with ❤️ by [Orv](https://github.com/ItsOrv)
