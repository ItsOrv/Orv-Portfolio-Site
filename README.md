# Orv Portfolio

A modern, minimalist portfolio website built with React and TypeScript. Features a clean terminal-inspired design with smooth animations and optimized performance.

## 🚀 Quick Start

```bash
# Clone repository
git clone https://github.com/ItsOrv/Orv-Site.git
cd Orv-Site

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` to view the site.

## 🛠️ Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **GSAP** - Advanced animations
- **Lenis** - Smooth scrolling

## 📦 Scripts

```bash
npm run dev      # Development server
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # Run ESLint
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

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
```

## Deployment

### Netlify (Recommended)

1. Build the project:
```bash
npm run build
```

2. Deploy to Netlify:
   - Connect your GitHub repository to Netlify
   - Set build command: `npm run build`
   - Set publish directory: `dist`
   - Deploy automatically on push to main branch

### Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

### GitHub Pages

1. Add to package.json:
```json
{
  "homepage": "https://yourusername.github.io/repository-name",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

2. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

3. Deploy:
```bash
npm run deploy
```

### Manual Deployment

1. Build the project:
```bash
npm run build
```

2. Upload the `dist` folder to your web server

3. Configure your server to serve `index.html` for all routes (SPA routing)

## Customization

All content is centralized in `src/content.ts`. You can easily modify:

- Profile information
- Skills and expertise levels
- Project details
- Contact information
- Section headings and descriptions

## Sections

- Hero: Animated terminal with typing effect
- About: Professional background and focus areas
- Skills: Interactive skill bars with progress
- Projects: Featured projects with tech stack
- Contact: Contact information and social links

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Key Components

- App.tsx: Main application with routing and animations
- content.ts: Centralized content management
- index.css: Global styles and Tailwind configuration

## Responsive Design

The website is fully responsive and optimized for:
- Desktop (1920px+)
- Laptop (1366px)
- Tablet (768px)
- Mobile (375px)

## Audio Features

- Typing sound effects
- Background music player
- Audio controls and mute functionality

## Performance

- Optimized animations with GSAP
- Smooth scrolling with Lenis
- Efficient React rendering
- Minimal bundle size

---

Built with React, TypeScript, and modern web technologies.
