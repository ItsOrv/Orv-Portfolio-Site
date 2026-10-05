import { useState, useRef, useEffect, memo } from 'react'

interface LazyImageProps {
  src: string
  alt: string
  className?: string
  placeholder?: string
  onError?: () => void
}

/**
 * Lazy-loaded image component with intersection observer
 * Improves performance by loading images only when visible
 */
export const LazyImage = memo<LazyImageProps>(({
  src,
  alt,
  className = '',
  placeholder,
  onError,
}) => {
  const [imageSrc, setImageSrc] = useState<string>(placeholder || '')
  const [isLoaded, setIsLoaded] = useState(false)
