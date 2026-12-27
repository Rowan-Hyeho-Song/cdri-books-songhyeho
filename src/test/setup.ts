import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// jsdom에 없는 브라우저 기능
vi.stubGlobal('matchMedia', () => ({
  matches: false,
  addEventListener: () => {},
  removeEventListener: () => {},
}))
vi.stubGlobal(
  'IntersectionObserver',
  class {
    observe() {}
    disconnect() {}
  },
)
vi.stubGlobal('scrollTo', () => {})

afterEach(() => {
  cleanup()
  localStorage.clear()
})
