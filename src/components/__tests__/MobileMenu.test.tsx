import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import MobileMenu from '../MobileMenu'

describe('MobileMenu', () => {
  beforeEach(() => {
    // Reset body overflow
    document.body.style.overflow = ''
  })
