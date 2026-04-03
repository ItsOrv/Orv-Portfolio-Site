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
  href: string
  icon: 'blue' | 'purple' | 'indigo' | 'green'
  description: string
}

export interface TerminalCommand {
  prompt: string
  command: string
  blink?: boolean
}

export interface SectionContent {
  terminalName: string
  terminalCommands: TerminalCommand[]
  heading: string
  subheading: string
}

export interface HeroContent {
  title: string
  subtitle: string
  description: string
  ctaWork: string
  ctaContact: string
  status: string
}

export interface AboutContent extends SectionContent {
  backgroundTitle: string
  focusTitle: string
  backgroundText: string
  focusText: string
}

export interface SkillsContent extends SectionContent {
  list: Skill[]
}

export interface ProjectsContent extends SectionContent {
  list: Project[]
}

export interface ContactContent extends SectionContent {
  info: ContactInfo[]
}

export interface FooterContent {
  status: string
