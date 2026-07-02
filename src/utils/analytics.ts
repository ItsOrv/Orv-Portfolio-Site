  trackWebVitals(): void {
    if (typeof window === 'undefined') return

    // Largest Contentful Paint (LCP)
    new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries()
      const lastEntry = entries[entries.length - 1]
      this.analytics.trackPerformance({
        name: 'LCP',
        value: lastEntry.startTime,
        delta: lastEntry.startTime,
        id: 'lcp',
        navigationType: 'navigate',
      })
    }).observe({ entryTypes: ['largest-contentful-paint'] })

    // First Input Delay (FID)
    new PerformanceObserver((entryList) => {
      for (const entry of entryList.getEntries()) {
        const fidEntry = entry as any
        this.analytics.trackPerformance({
          name: 'FID',
          value: fidEntry.processingStart - fidEntry.startTime,
          delta: fidEntry.processingStart - fidEntry.startTime,
          id: 'fid',
          navigationType: 'navigate',
        })
      }
    }).observe({ entryTypes: ['first-input'] })

    // Cumulative Layout Shift (CLS)
    let clsValue = 0
    new PerformanceObserver((entryList) => {
      for (const entry of entryList.getEntries()) {
        if (!(entry as any).hadRecentInput) {
          clsValue += (entry as any).value
        }
      }
      this.analytics.trackPerformance({
        name: 'CLS',
        value: clsValue,
        delta: clsValue,
        id: 'cls',
        navigationType: 'navigate',
      })
    }).observe({ entryTypes: ['layout-shift'] })
  }

  destroy(): void {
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
