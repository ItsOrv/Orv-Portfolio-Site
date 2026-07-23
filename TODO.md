# Project TODO and Known Issues

This document tracks incomplete features, known issues, and remaining work for the Orv Portfolio project.

## Incomplete Features

### Project Showcase
- [ ] Project images and screenshots need to be added to `public/images/projects/`
- [ ] Some projects have empty screenshot arrays that need to be populated
- [ ] Project detail modal could be enhanced with image galleries
- [ ] Video embeds for projects with videoUrl are not yet implemented

### Content Management
- [ ] Some projects in `src/content.ts` are marked as placeholders and need real project data
- [ ] Project descriptions in content.ts may not match the detailed project files in `src/data/projects/`
- [ ] Contact email in content.ts (contact@orv.dev) differs from profile email (poriya.saw@gmail.com) - needs consistency

### Testing
- [ ] Test coverage is incomplete - many components lack unit tests
- [ ] Integration tests for user interactions are missing
- [ ] E2E tests with Playwright are not yet implemented

### Performance
- [ ] Service Worker for offline functionality is planned but not implemented
- [ ] Critical CSS inlining could be optimized further
- [ ] Image optimization pipeline needs to be set up (WebP conversion, responsive images)

### Accessibility
- [ ] Some components may need additional ARIA labels
- [ ] Keyboard navigation could be improved in project modals
- [ ] Screen reader testing needs to be performed

### SEO
- [ ] Meta tags and Open Graph tags need to be added
- [ ] Structured data (JSON-LD) for projects is not implemented
- [ ] Sitemap generation is not automated

### Analytics
- [ ] Analytics integration is mentioned in PERFORMANCE.md but not implemented
- [ ] Performance monitoring utilities referenced in codebase are not present

## Known Issues
