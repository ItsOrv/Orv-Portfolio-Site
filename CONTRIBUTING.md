# Contributing to Orv Portfolio

Thank you for your interest in contributing to this project! This document provides guidelines and information for contributors.

## Development Setup

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Git

### Installation

1. Clone the repository:
```bash
git clone https://github.com/ItsOrv/Orv-Site.git
cd Orv-Site
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

## Project Structure

```
src/
├── components/          # React components
│   ├── AboutSection.tsx
│   ├── SkillsSection.tsx
│   ├── ProjectsSection.tsx
│   ├── ContactSection.tsx
│   ├── ErrorBoundary.tsx
│   ├── MobileMenu.tsx
│   └── ...
├── utils/              # Utility functions
│   ├── types.ts        # TypeScript type definitions
│   ├── analytics.ts    # Analytics and performance monitoring
│   └── typeSound.ts    # Audio utilities
├── test/               # Test files
│   ├── setup.ts
│   └── App.test.tsx
├── content.ts          # All customizable content
├── App.tsx            # Main application component
├── main.tsx           # React entry point
└── index.css          # Global styles and Tailwind
```

## Development Guidelines

### Code Style

- Use TypeScript for all new code
- Follow the existing code style and patterns
- Use meaningful variable and function names
- Add comments for complex logic
- Keep components small and focused

### Component Guidelines

- Use functional components with hooks
- Implement proper TypeScript types
- Add accessibility attributes (ARIA labels, roles)
- Use lazy loading for performance
- Wrap components in ErrorBoundary when needed

### Styling Guidelines

- Use Tailwind CSS classes
- Follow the existing design system
- Use CSS custom properties for theming
- Ensure responsive design
- Test on multiple screen sizes

