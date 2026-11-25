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

