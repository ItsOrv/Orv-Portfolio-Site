import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { fetchGitHubProjects, mergeProjects } from '../../services/githubService'
import { githubConfig } from '../../config/github'
import type { Project } from '../../types/project'

// Mock fetch
global.fetch = vi.fn()

// Store original config
const originalIgnoreRepos: string[] = [...githubConfig.ignoreRepos]

describe('GitHub Service', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    // Clear localStorage if available
    if (typeof localStorage !== 'undefined' && localStorage.clear) {
      localStorage.clear()
    }
    // Reset ignore list
    githubConfig.ignoreRepos = [...originalIgnoreRepos]
  })

  afterEach(() => {
    // Restore ignore list
    githubConfig.ignoreRepos = [...originalIgnoreRepos]
  })

