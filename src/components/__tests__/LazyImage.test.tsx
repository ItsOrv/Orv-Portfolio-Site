import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { LazyImage } from '../LazyImage'

// Mock IntersectionObserver
const mockIntersectionObserver = vi.fn()
const mockObserve = vi.fn()
const mockDisconnect = vi.fn()

beforeEach(() => {
  mockIntersectionObserver.mockReturnValue({
    observe: mockObserve,
    disconnect: mockDisconnect,
  })
  global.IntersectionObserver = mockIntersectionObserver as unknown as typeof IntersectionObserver
})

describe('LazyImage', () => {
  it('renders with placeholder initially', () => {
    render(
      <LazyImage
        src="/test.jpg"
        alt="Test image"
        placeholder="/placeholder.jpg"
      />
    )
    const img = screen.getByAltText('Test image')
    expect(img).toHaveAttribute('src', '/placeholder.jpg')
  })

  it('observes intersection', () => {
    render(<LazyImage src="/test.jpg" alt="Test" />)
    expect(mockObserve).toHaveBeenCalled()
  })

  it('loads image when intersecting', async () => {
    let intersectionCallback: ((entries: IntersectionObserverEntry[]) => void) | undefined

    mockIntersectionObserver.mockImplementation((callback) => {
      intersectionCallback = callback as (entries: IntersectionObserverEntry[]) => void
      return {
        observe: mockObserve,
        disconnect: mockDisconnect,
      }
    })
