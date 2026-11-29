import '@testing-library/jest-dom/vitest'

// jsdom no implementa IntersectionObserver (lo usan Navbar y useScrollReveal)
globalThis.IntersectionObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() { return [] }
}

// jsdom no implementa matchMedia
window.matchMedia ??= (query) => ({
  matches: false, media: query, onchange: null,
  addEventListener() {}, removeEventListener() {},
  addListener() {}, removeListener() {}, dispatchEvent: () => false,
})

// Sin `globals: true`, Testing Library no limpia el DOM solo entre tests
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'
afterEach(cleanup)
