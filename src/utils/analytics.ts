// Analytics and performance monitoring utilities

interface AnalyticsEvent {
  action: string
  category: string
  label?: string
  value?: number
}

interface PerformanceMetric {
  name: string
  value: number
  delta: number
  id: string
  navigationType: string
}

