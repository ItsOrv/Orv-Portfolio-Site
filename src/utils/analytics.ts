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

class Analytics {
  private isEnabled: boolean
  private sessionId: string

  constructor() {
    this.isEnabled = process.env.NODE_ENV === 'production'
    this.sessionId = this.generateSessionId()
  }

  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  // Track custom events
  trackEvent(event: AnalyticsEvent): void {
    if (!this.isEnabled) return

    try {
      // Google Analytics 4 (if implemented)
      if (typeof (window as any).gtag !== 'undefined') {
        (window as any).gtag('event', event.action, {
          event_category: event.category,
          event_label: event.label,
          value: event.value,
        })
      }

      // Custom analytics endpoint (if you have one)
      this.sendToCustomEndpoint('event', event)
    } catch (error) {
      console.warn('Analytics tracking failed:', error)
    }
  }

  // Track page views
  trackPageView(page: string): void {
    if (!this.isEnabled) return

    try {
      if (typeof (window as any).gtag !== 'undefined') {
        (window as any).gtag('config', 'GA_MEASUREMENT_ID', {
          page_title: document.title,
          page_location: window.location.href,
          page_path: page,
        })
      }

      this.sendToCustomEndpoint('pageview', { page, sessionId: this.sessionId })
    } catch (error) {
      console.warn('Page view tracking failed:', error)
    }
  }

  // Track performance metrics
  trackPerformance(metric: PerformanceMetric): void {
    if (!this.isEnabled) return

    try {
      this.sendToCustomEndpoint('performance', {
        ...metric,
        sessionId: this.sessionId,
        timestamp: Date.now(),
      })
    } catch (error) {
      console.warn('Performance tracking failed:', error)
    }
  }

  // Track user interactions
  trackInteraction(element: string, action: string): void {
    this.trackEvent({
      action,
      category: 'interaction',
      label: element,
    })
  }

  // Track scroll depth
  trackScrollDepth(depth: number): void {
    this.trackEvent({
      action: 'scroll',
      category: 'engagement',
      label: 'scroll_depth',
      value: depth,
    })
  }

  // Track time on page
  trackTimeOnPage(timeInSeconds: number): void {
    this.trackEvent({
      action: 'time_on_page',
      category: 'engagement',
      value: timeInSeconds,
    })
  }
