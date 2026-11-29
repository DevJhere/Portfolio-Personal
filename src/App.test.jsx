import { render } from '@testing-library/react'
import { test, expect } from 'vitest'
import App from './App'

test('App renderiza sin errores y muestra un <main>', () => {
  const { container } = render(<App />)
  expect(container.querySelector('main')).toBeInTheDocument()
})
