import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import ProjectsSection from '../ProjectsSection'

// Mock the projects data
vi.mock('../../data/projects', () => ({
  getFeaturedProjects: () => [
    {
      id: 'test-project',
      title: 'Test Project',
      description: 'Test description',
      shortDescription: 'Short test description',
      image: '/test.jpg',
      technologies: ['React', 'TypeScript'],
      category: 'web-development',
      status: 'completed' as const,
      featured: true,
      startDate: '2025-01-01',
      challenges: ['Challenge 1'],
      solutions: ['Solution 1'],
      results: ['Result 1'],
      screenshots: [],
      tags: ['test'],
      difficulty: 'intermediate' as const,
      timeSpent: '2 weeks',
    },
  ],
}))

describe('ProjectsSection', () => {
  beforeEach(() => {
    // Mock window.matchMedia
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation(() => ({
        matches: false,
        media: '',
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
