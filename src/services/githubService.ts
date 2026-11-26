import type { Project } from '../types/project'
import { githubConfig, type ManualProject } from '../config/github'

interface GitHubRepo {
  id: number
  name: string
  full_name: string
  description: string | null
  html_url: string
  homepage: string | null
  language: string | null
  topics: string[]
  created_at: string
  updated_at: string
  pushed_at: string
  stargazers_count: number
  forks_count: number
  archived: boolean
  disabled: boolean
  private: boolean
}

interface CachedProjects {
  projects: Project[]
  timestamp: number
}

const CACHE_KEY = 'github_projects_cache'
const CACHE_DURATION = githubConfig.updateInterval

/**
 * Convert GitHub repository to Project format
 */
const repoToProject = (repo: GitHubRepo): Project => {
  // Extract technologies from topics and language
  const technologies = [
    ...(repo.language ? [repo.language] : []),
    ...repo.topics.filter(topic => 
      !['portfolio', 'personal', 'website'].includes(topic.toLowerCase())
    ),
  ]

  // Determine category based on topics and description
  const getCategory = (): string => {
    const desc = (repo.description || '').toLowerCase()
    const topics = repo.topics.map(t => t.toLowerCase())
    
    if (topics.includes('telegram') || desc.includes('telegram')) {
      return 'telegram-bot'
    }
    if (topics.includes('cybersecurity') || desc.includes('security')) {
      return 'cybersecurity'
    }
    if (topics.includes('ai') || topics.includes('ml') || topics.includes('machine-learning')) {
      return 'ai-ml'
    }
    return 'web-development'
  }

  // Determine status based on last push
  const getStatus = (): 'completed' | 'in-progress' | 'planned' => {
    const daysSincePush = (Date.now() - new Date(repo.pushed_at).getTime()) / (1000 * 60 * 60 * 24)
    if (daysSincePush > 90) return 'completed'
    if (daysSincePush > 30) return 'in-progress'
    return 'in-progress'
  }

  // Create short description from full description
  const shortDescription = repo.description 
    ? (repo.description.length > 120 ? repo.description.substring(0, 120) + '...' : repo.description)
