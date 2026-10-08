import { Suspense, type ReactNode } from 'react'
import { TerminalHeader } from './TerminalHeader'

interface TerminalCommand {
  prompt: string
  command: string
  blink?: boolean
}

interface SectionWrapperProps {
  id: string
