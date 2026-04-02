// Type definitions for better type safety

export interface Skill {
  name: string
  level: number
}

export interface Project {
  title: string
  description: string
  tech: string[]
  status: 'Live' | 'Development' | 'Planned'
  url?: string
  github?: string
}

export interface ContactInfo {
  type: 'email' | 'github' | 'telegram' | 'linkedin'
  label: string
