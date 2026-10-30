import { useEffect, useRef } from 'react'
import Lenis from 'lenis'

interface UseLenisScrollOptions {
  isMobile: boolean
  isLowEnd: boolean
  prefersReducedMotion: boolean
}

/**
 * Custom hook for Lenis smooth scrolling initialization
 */
export const useLenisScroll = (options: UseLenisScrollOptions) => {
  const lenisRef = useRef<Lenis | null>(null)
  const rafIdRef = useRef<number | null>(null)

  useEffect(() => {
    const { isMobile, isLowEnd, prefersReducedMotion } = options

    // Initialize optimized smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -8 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: !isMobile && !isLowEnd && !prefersReducedMotion,
      wheelMultiplier: isLowEnd ? 0.6 : 0.8,
      touchMultiplier: isLowEnd ? 1.2 : 1.5,
      ...((isMobile || isLowEnd || prefersReducedMotion) && { smooth: false }),
    })

    lenisRef.current = lenis

