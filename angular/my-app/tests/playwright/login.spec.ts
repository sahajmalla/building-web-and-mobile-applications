import { test, expect } from '@playwright/test';

test.describe('Login Page', () => {
  test('should navigate to login page and submit form to redirect to dashboard', async ({ page }) => {
    // Navigate to the login page
    await page.goto('http://localhost:4200/login');

    // Locate the form elements
    const emailInput = page.locator('input[type="email"]');
    const passwordInput = page.locator('input[type="password"]');
    const rememberMeCheckbox = page.locator('mat-checkbox');
    const submitButton = page.locator('button[type="submit"]');

    // Ensure all elements are visible
    await expect(emailInput).toBeVisible();
    await expect(passwordInput).toBeVisible();
    await expect(rememberMeCheckbox).toBeVisible();
    await expect(submitButton).toBeVisible();

    // Verify submit button is initially disabled (form is invalid)
    await expect(submitButton).toBeDisabled();

    // Fill out the form
    await emailInput.fill('test@example.com');
    await passwordInput.fill('password123');

    // Click the remember me checkbox
    await rememberMeCheckbox.click();

    // Verify submit button is now enabled (form is valid)
    await expect(submitButton).toBeEnabled();

    // Submit the form
    await submitButton.click();

    // Ensure we get redirected to /dashboard after form submission
    await expect(page).toHaveURL(/.*\/dashboard/);
  });
});
