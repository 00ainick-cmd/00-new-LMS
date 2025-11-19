import React from 'react'
import { render, screen } from '@testing-library/react'
import { Loading, LoadingPage, LoadingSkeleton } from '@/components/common/Loading'

describe('Loading component', () => {
  it('renders with default props', () => {
    render(<Loading />)
    // Component should render without errors
    expect(document.querySelector('.flex')).toBeInTheDocument()
  })

  it('renders with text', () => {
    render(<Loading text="Loading content..." />)
    expect(screen.getByText('Loading content...')).toBeInTheDocument()
  })

  it('applies custom className', () => {
    const { container } = render(<Loading className="custom-class" />)
    expect(container.firstChild).toHaveClass('custom-class')
  })

  it('renders pixel variant', () => {
    const { container } = render(<Loading variant="pixel" />)
    expect(container.querySelector('.bg-primary')).toBeInTheDocument()
  })

  it('renders arcade variant', () => {
    render(<Loading variant="arcade" />)
    // Arcade variant renders animated text
    expect(screen.getByText('P')).toBeInTheDocument()
    expect(screen.getByText('L')).toBeInTheDocument()
    expect(screen.getByText('A')).toBeInTheDocument()
    expect(screen.getByText('Y')).toBeInTheDocument()
  })

  it('renders dots variant', () => {
    const { container } = render(<Loading variant="dots" />)
    const dots = container.querySelectorAll('.rounded-full')
    expect(dots.length).toBe(3)
  })

  it('applies size correctly', () => {
    const { rerender, container } = render(<Loading variant="dots" size="sm" />)
    expect(container.querySelector('.w-4')).toBeInTheDocument()

    rerender(<Loading variant="dots" size="lg" />)
    expect(container.querySelector('.w-12')).toBeInTheDocument()
  })
})

describe('LoadingPage component', () => {
  it('renders full page loading state', () => {
    render(<LoadingPage />)
    expect(screen.getByText('Loading...')).toBeInTheDocument()
  })

  it('renders with custom text', () => {
    render(<LoadingPage text="Custom loading..." />)
    expect(screen.getByText('Custom loading...')).toBeInTheDocument()
  })

  it('has full screen styling', () => {
    const { container } = render(<LoadingPage />)
    expect(container.firstChild).toHaveClass('min-h-screen')
  })
})

describe('LoadingSkeleton component', () => {
  it('renders with default styles', () => {
    const { container } = render(<LoadingSkeleton />)
    expect(container.firstChild).toHaveClass('bg-muted')
    expect(container.firstChild).toHaveClass('rounded')
  })

  it('applies custom className', () => {
    const { container } = render(<LoadingSkeleton className="w-full h-10" />)
    expect(container.firstChild).toHaveClass('w-full')
    expect(container.firstChild).toHaveClass('h-10')
  })
})
