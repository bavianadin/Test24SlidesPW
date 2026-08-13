import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class AccountPage extends BasePage {
  readonly searchBox: Locator;
  readonly reviewsHeading: Locator;
  readonly loginToView: Locator;
  readonly profileTab: Locator;
  readonly reviewTab: Locator;

  constructor(page: Page) {
    super(page);
    this.searchBox = page.getByPlaceholder('Cari di sini');
    this.reviewsHeading = page.getByRole('heading', { name: /Ulasan Pengguna/i }).first();
    this.loginToView = page.getByText(/Login untuk melihat/i).first();
    this.profileTab = page.getByRole('link', { name: 'Profile' });
    this.reviewTab = page.getByRole('link', { name: 'Review' });
  }

  accountHeading(accountNumber: string): Locator {
    return this.page.getByRole('heading', { name: accountNumber }).first();
  }

  async expectLoaded(accountNumber: string) {
    await expect(this.page).toHaveURL(new RegExp(`/account/${accountNumber}`), {
      timeout: 60_000,
    });
    await this.waitForSiteReady();
    await expect(this.accountHeading(accountNumber)).toBeVisible({ timeout: 30_000 });
  }

  async expectPublicProfileContent() {
    await expect(this.loginToView).toBeVisible({ timeout: 30_000 });
    await expect(this.reviewTab.first()).toBeVisible();
  }
}
