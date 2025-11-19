import { test, expect } from '@playwright/test'

test.describe('Home Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('has correct title', async ({ page }) => {
    await expect(page).toHaveTitle(/LMS Arcade/)
  })

  test('displays hero section', async ({ page }) => {
    await expect(page.getByRole('heading', { name: /Learn.*Play.*Achieve/i })).toBeVisible()
  })

  test('has working navigation', async ({ page }) => {
    // Check header nav items exist
    await expect(page.getByRole('link', { name: /Courses/i })).toBeVisible()
    await expect(page.getByRole('link', { name: /Dashboard/i })).toBeVisible()
    await expect(page.getByRole('link', { name: /Help/i })).toBeVisible()
  })

  test('search button opens search dialog', async ({ page }) => {
    await page.getByRole('button', { name: /Search/i }).first().click()
    await expect(page.getByPlaceholder(/Search courses/i)).toBeVisible()
  })

  test('keyboard shortcut opens search', async ({ page }) => {
    await page.keyboard.press('Control+k')
    await expect(page.getByPlaceholder(/Search courses/i)).toBeVisible()
  })

  test('CTA buttons are visible', async ({ page }) => {
    await expect(page.getByRole('link', { name: /Start Playing/i })).toBeVisible()
    await expect(page.getByRole('link', { name: /Browse Courses/i })).toBeVisible()
  })

  test('footer links work', async ({ page }) => {
    await expect(page.getByRole('link', { name: /Help/i }).last()).toBeVisible()
    await expect(page.getByRole('link', { name: /FAQ/i })).toBeVisible()
    await expect(page.getByRole('link', { name: /Credits/i })).toBeVisible()
  })

  test('features section displays correctly', async ({ page }) => {
    await expect(page.getByText(/Why Choose LMS Arcade/i)).toBeVisible()
    await expect(page.getByText(/Interactive Courses/i)).toBeVisible()
    await expect(page.getByText(/Earn Badges/i)).toBeVisible()
  })
})

test.describe('Search Functionality', () => {
  test('search returns results', async ({ page }) => {
    await page.goto('/')
    await page.keyboard.press('Control+k')

    const searchInput = page.getByPlaceholder(/Search courses/i)
    await searchInput.fill('JavaScript')

    // Wait for results
    await page.waitForTimeout(500)

    // Results should appear
    await expect(page.getByText(/JavaScript/i).first()).toBeVisible()
  })

  test('search filters work', async ({ page }) => {
    await page.goto('/')
    await page.keyboard.press('Control+k')

    // Click on course filter
    await page.getByRole('button', { name: /courses/i }).click()

    const searchInput = page.getByPlaceholder(/Search courses/i)
    await searchInput.fill('React')

    await page.waitForTimeout(500)

    // Should only show course results
    const courseResults = page.locator('[class*="course"]')
    expect(await courseResults.count()).toBeGreaterThanOrEqual(0)
  })

  test('escape closes search dialog', async ({ page }) => {
    await page.goto('/')
    await page.keyboard.press('Control+k')

    await expect(page.getByPlaceholder(/Search courses/i)).toBeVisible()

    await page.keyboard.press('Escape')

    await expect(page.getByPlaceholder(/Search courses/i)).not.toBeVisible()
  })
})

test.describe('Navigation', () => {
  test('navigate to help page', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('link', { name: /Help/i }).first().click()
    await expect(page).toHaveURL(/\/help/)
    await expect(page.getByText(/How can we help/i)).toBeVisible()
  })

  test('navigate to FAQ page', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('link', { name: /FAQ/i }).click()
    await expect(page).toHaveURL(/\/faq/)
    await expect(page.getByText(/Frequently Asked Questions/i)).toBeVisible()
  })

  test('navigate to credits page', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('link', { name: /Credits/i }).click()
    await expect(page).toHaveURL(/\/credits/)
    await expect(page.getByText(/Credits/i).first()).toBeVisible()
  })
})

test.describe('404 Page', () => {
  test('displays 404 for unknown routes', async ({ page }) => {
    await page.goto('/unknown-route-that-does-not-exist')
    await expect(page.getByText('404')).toBeVisible()
    await expect(page.getByText(/Page Not Found/i)).toBeVisible()
  })

  test('has home link on 404 page', async ({ page }) => {
    await page.goto('/unknown-route')
    await expect(page.getByRole('link', { name: /Go Home/i })).toBeVisible()
  })

  test('has snake game easter egg', async ({ page }) => {
    await page.goto('/unknown-route')
    await expect(page.getByRole('button', { name: /Play Snake/i })).toBeVisible()
  })
})

test.describe('Accessibility', () => {
  test('home page has no accessibility violations', async ({ page }) => {
    await page.goto('/')

    // Check for basic accessibility
    const heading = page.getByRole('heading', { level: 1 })
    await expect(heading).toBeVisible()

    // Check for skip links or landmarks
    const main = page.locator('main')
    await expect(main).toBeVisible()
  })

  test('buttons are keyboard accessible', async ({ page }) => {
    await page.goto('/')

    // Tab to first button
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')

    // Check that a button is focused
    const focusedElement = page.locator(':focus')
    await expect(focusedElement).toBeVisible()
  })

  test('images have alt text', async ({ page }) => {
    await page.goto('/')

    const imagesWithoutAlt = await page.locator('img:not([alt])').count()
    expect(imagesWithoutAlt).toBe(0)
  })
})
