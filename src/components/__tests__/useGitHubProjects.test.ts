import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { useGitHubProjects } from '../../hooks/useGitHubProjects'
import type { Project } from '../../types/project'
import * as githubService from '../../services/githubService'

// Mock the service
vi.mock('../../services/githubService', () => ({
  getCachedProjects: vi.fn(),
  refreshProjects: vi.fn(),
  initProjectSync: vi.fn(),
  mergeProjects: vi.fn((github, manual) => [...manual, ...github]),
}))

vi.mock('../../data/projects', () => ({
  projects: [],
  getFeaturedProjects: vi.fn(() => []),
}))

describe('useGitHubProjects', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    // Clear localStorage if available
    if (typeof localStorage !== 'undefined' && localStorage.clear) {
      localStorage.clear()
    }
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('loads projects on mount', async () => {
    const mockProjects: Project[] = [
      {
        id: 'github-1',
        title: 'Test Project',
        description: 'Test',
        shortDescription: 'Test',
        image: '',
        technologies: ['TypeScript'],
        category: 'web-development',
        status: 'completed',
        featured: true,
        githubUrl: 'https://github.com/test/project',
        startDate: '2024-01-01',
        challenges: [],
        solutions: [],
        results: [],
        screenshots: [],
