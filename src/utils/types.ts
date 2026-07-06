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
