import { memo } from 'react'
import { AlertCircle, RefreshCw, Home } from 'lucide-react'

interface ErrorFallbackProps {
  error?: Error
  resetError?: () => void
  showHomeButton?: boolean
}

/**
 * Reusable error fallback component
 * Provides consistent error UI across the application
 */
export const ErrorFallback = memo<ErrorFallbackProps>(({
  error,
  resetError,
  showHomeButton = false,
}) => {
  const handleReload = () => {
    window.location.reload()
  }

  const handleGoHome = () => {
