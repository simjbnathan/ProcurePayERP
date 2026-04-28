import { render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { App } from '../App'

describe('App', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ status: 'Healthy' }),
      }),
    )
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('renders the frontend shell', async () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /purchase-to-pay workspace/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /vendors/i })).toBeInTheDocument()
    expect(await screen.findByText(/api healthy/i)).toBeInTheDocument()
  })
})
