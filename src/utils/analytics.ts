    if (this.observer) {
      this.observer.disconnect()
    }
  }
}

// Create singleton instances
export const analytics = new Analytics()
export const performanceMonitor = new PerformanceMonitor(analytics)

// Utility functions for easy use
export const trackEvent = (event: AnalyticsEvent) => analytics.trackEvent(event)
export const trackPageView = (page: string) => analytics.trackPageView(page)
export const trackInteraction = (element: string, action: string) => analytics.trackInteraction(element, action)
export const trackScrollDepth = (depth: number) => analytics.trackScrollDepth(depth)
export const trackTimeOnPage = (timeInSeconds: number) => analytics.trackTimeOnPage(timeInSeconds)
export const trackFormSubmission = (formName: string, success: boolean) => analytics.trackFormSubmission(formName, success)
export const trackExternalLink = (url: string) => analytics.trackExternalLink(url)
export const trackDownload = (fileName: string, fileType: string) => analytics.trackDownload(fileName, fileType)

// Initialize performance monitoring
if (typeof window !== 'undefined') {
  performanceMonitor.trackWebVitals()
}
