import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class PhoneSearchPage extends BasePage {
  readonly heading: Locator;
  readonly phoneInput: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { level: 1, name: /Cek Telepon Penipu Online/i });
    this.phoneInput = page
      .getByPlaceholder(/Masukkan nomor telepon|nomor telepon|phone/i)
      .or(page.locator('input[type="tel"]'))
      .or(page.locator('input[name*="phone" i]'))
      .or(page.locator('main input[type="text"], form input[type="text"], input[type="search"]'))
      .first();
    this.searchButton = page.getByRole('button', { name: /Cari|Check|Cek/i }).first();
  }

  async open() {
    await this.goto('/search/phone');
  }

  async expectLoaded() {
    await expect(this.heading).toBeVisible({ timeout: 30_000 });
  }

  async searchPhone(phoneNumber: string) {
    await expect(this.phoneInput).toBeVisible({ timeout: 30_000 });
    await this.phoneInput.fill(phoneNumber);
    await Promise.all([
      this.page.waitForURL(/\/(account|phone|search)/i, { timeout: 60_000 }),
      this.searchButton.click(),
    ]);
    await this.waitForSiteReady();
  }
}
