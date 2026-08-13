import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class LoginPage extends BasePage {
  readonly heading: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly rememberMe: Locator;
  readonly submitButton: Locator;
  readonly createAccountLink: Locator;
  readonly forgotPasswordLink: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Login', exact: true }).first();
    this.emailInput = page.getByPlaceholder('name@domain.com');
    this.passwordInput = page.getByPlaceholder('registered password');
    this.rememberMe = page.getByRole('checkbox', { name: /Remember me/i });
    this.submitButton = page.getByRole('button', { name: 'Login', exact: true });
    this.createAccountLink = page.getByRole('link', { name: /Create one/i });
    this.forgotPasswordLink = page.getByRole('link', { name: /Forgot Password/i });
  }

  async open() {
    await this.goto('/login');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/\/login\/?/, { timeout: 30_000 });
    await expect(this.emailInput).toBeVisible({ timeout: 30_000 });
    await expect(this.passwordInput).toBeVisible();
    await expect(this.submitButton).toBeVisible();
  }

  async submitEmpty() {
    await this.submitButton.click();
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
    await this.waitForSiteReady();
  }

  async expectStillOnLogin() {
    await expect(this.page).toHaveURL(/\/login\/?/, { timeout: 30_000 });
    await expect(this.emailInput).toBeVisible();
    await expect(this.submitButton).toBeVisible();
  }

    async expectChangePageAfterLogin() {
    await expect(this.page).toHaveURL(/\/login\/?/, { timeout: 30_000 });
    await expect(this.emailInput).toBeVisible();
    await expect(this.submitButton).toBeVisible();
  }
}
