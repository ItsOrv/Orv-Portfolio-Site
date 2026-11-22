import { useState, useEffect } from 'react'
import type { Project } from '../types/project'
import { getCachedProjects, refreshProjects, mergeProjects } from '../services/githubService'
import { getFeaturedProjects as getStaticFeaturedProjects, projects as staticProjects } from '../data/projects'
import { githubConfig } from '../config/github'

/**
 * Custom hook to manage GitHub projects with automatic updates
 */
export const useGitHubProjects = () => {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null)

  useEffect(() => {
    const loadProjects = async () => {
      try {
        setLoading(true)
        setError(null)
        const githubProjects = await getCachedProjects()
        // Merge with static projects
        const allProjects = mergeProjects(githubProjects, githubConfig.manualProjects)
