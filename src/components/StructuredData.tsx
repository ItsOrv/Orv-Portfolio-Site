import { useEffect } from 'react'
import { getFeaturedProjects } from '../data/projects'

/**
 * Component to safely inject structured data (JSON-LD) into the document head
 * This avoids using dangerouslySetInnerHTML in the component body
 */
export const StructuredData = () => {
  useEffect(() => {
    // Only run in browser
    if (typeof window === 'undefined') return
