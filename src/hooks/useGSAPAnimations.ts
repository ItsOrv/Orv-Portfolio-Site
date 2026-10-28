import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

interface UseGSAPAnimationsOptions {
  isLowEnd: boolean
  prefersReducedMotion: boolean
}

/**
 * Custom hook for GSAP scroll-triggered animations
 */
export const useGSAPAnimations = (options: UseGSAPAnimationsOptions) => {
  useEffect(() => {
    const { isLowEnd, prefersReducedMotion } = options

