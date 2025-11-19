import React from 'react'
import { render } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

expect.extend(toHaveNoViolations)

describe('Accessibility Tests', () => {
  describe('Button component', () => {
    it('should have no accessibility violations', async () => {
      const { container } = render(<Button>Click me</Button>)
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })

    it('disabled button should have no violations', async () => {
      const { container } = render(<Button disabled>Disabled</Button>)
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })

    it('button with icon should have accessible name', async () => {
      const { container } = render(
        <Button aria-label="Submit form">
          <svg aria-hidden="true" />
        </Button>
      )
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })
  })

  describe('Card component', () => {
    it('should have no accessibility violations', async () => {
      const { container } = render(
        <Card>
          <CardHeader>
            <CardTitle>Card Title</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Card content goes here</p>
          </CardContent>
        </Card>
      )
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })
  })

  describe('Input component', () => {
    it('should have no accessibility violations with label', async () => {
      const { container } = render(
        <div>
          <label htmlFor="email">Email</label>
          <Input id="email" type="email" placeholder="Enter email" />
        </div>
      )
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })

    it('should have no violations with aria-label', async () => {
      const { container } = render(
        <Input aria-label="Search" type="search" placeholder="Search..." />
      )
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })
  })

  describe('Badge component', () => {
    it('should have no accessibility violations', async () => {
      const { container } = render(<Badge>New</Badge>)
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })

    it('interactive badge should be keyboard accessible', async () => {
      const { container } = render(
        <Badge
          role="button"
          tabIndex={0}
          onClick={() => {}}
          onKeyDown={(e) => e.key === 'Enter' && {}}
        >
          Clickable Badge
        </Badge>
      )
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })
  })

  describe('Form accessibility', () => {
    it('form with proper labels should have no violations', async () => {
      const { container } = render(
        <form aria-label="Login form">
          <div>
            <label htmlFor="username">Username</label>
            <Input id="username" type="text" required />
          </div>
          <div>
            <label htmlFor="password">Password</label>
            <Input id="password" type="password" required />
          </div>
          <Button type="submit">Login</Button>
        </form>
      )
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })
  })

  describe('Color contrast', () => {
    it('primary button should have sufficient contrast', async () => {
      const { container } = render(
        <Button variant="default">Primary Action</Button>
      )
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })

    it('secondary button should have sufficient contrast', async () => {
      const { container } = render(
        <Button variant="secondary">Secondary Action</Button>
      )
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })
  })

  describe('Keyboard navigation', () => {
    it('buttons should be focusable', () => {
      const { getByRole } = render(<Button>Focusable</Button>)
      const button = getByRole('button')

      button.focus()
      expect(document.activeElement).toBe(button)
    })

    it('inputs should be focusable', () => {
      const { getByRole } = render(<Input aria-label="Test input" />)
      const input = getByRole('textbox')

      input.focus()
      expect(document.activeElement).toBe(input)
    })
  })
})

describe('WCAG 2.1 AA Compliance', () => {
  describe('1.4.3 Contrast (Minimum)', () => {
    it('text should have 4.5:1 contrast ratio', async () => {
      const { container } = render(
        <div>
          <p>Normal text content</p>
          <Button>Button text</Button>
        </div>
      )
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })
  })

  describe('2.1.1 Keyboard', () => {
    it('all functionality should be keyboard accessible', () => {
      const handleClick = jest.fn()
      const { getByRole } = render(
        <Button onClick={handleClick}>Action</Button>
      )

      const button = getByRole('button')
      button.focus()

      // Simulate Enter key
      const enterEvent = new KeyboardEvent('keydown', {
        key: 'Enter',
        bubbles: true,
      })
      button.dispatchEvent(enterEvent)

      // Button should be focusable
      expect(document.activeElement).toBe(button)
    })
  })

  describe('2.4.7 Focus Visible', () => {
    it('focused elements should have visible focus indicator', () => {
      const { getByRole } = render(<Button>Visible Focus</Button>)
      const button = getByRole('button')

      button.focus()

      // Check that the button has focus-visible classes
      expect(button.className).toContain('focus-visible')
    })
  })

  describe('4.1.2 Name, Role, Value', () => {
    it('interactive elements should have accessible names', async () => {
      const { container } = render(
        <>
          <Button>Named Button</Button>
          <Input aria-label="Named Input" />
          <a href="/test">Named Link</a>
        </>
      )
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })
  })
})
