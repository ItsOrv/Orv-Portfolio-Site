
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
  copyright: string
  tech: string
  eof: string
}

export interface Profile {
  name: string
  title: string
  shortBio: string
  about: {
    background: string
    focus: string
  }
  contact: {
    email: string
    linkedin: string
    github: string
    telegram: string
  }
}

export interface Content {
  profile: Profile
  hero: HeroContent
  about: AboutContent
  skills: SkillsContent
  projects: ProjectsContent
  contact: ContactContent
  footer: FooterContent
}

// Utility types
export type Theme = 'dark' | 'light'
export type AnimationType = 'fade' | 'slide' | 'scale' | 'none'
export type DeviceType = 'mobile' | 'tablet' | 'desktop'

// Component props types
export interface BaseComponentProps {
  className?: string
  children?: React.ReactNode
}

export interface AnimatedComponentProps extends BaseComponentProps {
  animation?: AnimationType
  delay?: number
  duration?: number
}

// API response types (for future use)
export interface ApiResponse<T> {
  data: T
  success: boolean
  message?: string
  error?: string
}

// Form types (for future contact form)
export interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

export interface FormValidation {
  isValid: boolean
  errors: Record<string, string>
}
