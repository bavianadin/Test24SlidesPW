import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class HomePage extends BasePage {
  readonly heading: Locator;
  readonly rekeningTab: Locator;
  readonly teleponTab: Locator;
  readonly accountInput: Locator;
  readonly searchButton: Locator;
  readonly exampleAccountLink: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { level: 1, name: /Cek Penipu Online/i });
    this.rekeningTab = page.getByRole('link', { name: 'Rekening' }).first();
    this.teleponTab = page.getByRole('link', { name: 'Telepon' }).first();
    this.accountInput = page.getByPlaceholder('Masukkan nomor rekening');
    this.searchButton = page.getByRole('button', { name: 'Cari' });
    this.exampleAccountLink = page.getByRole('link', { name: '159753258000' });
  }

  async open() {
    await this.goto('/');
  }

  async expectLoaded() {
    await expect(this.heading).toBeVisible();
    await expect(this.accountInput).toBeVisible();
  }

  async searchAccount(accountNumber: string) {
    await this.accountInput.fill(accountNumber);
    await this.searchButton.click();
    await this.waitForSiteReady();

    if (!this.page.url().includes(`/account/${accountNumber}`)) {
      await this.goto(`/search?q=${accountNumber}`);
      await this.waitForSiteReady();
    }

    await expect(this.page).toHaveURL(new RegExp(`/account/${accountNumber}`), {
      timeout: 60_000,
    });
  }

  async goToCekTelepon() {
    await this.navLink(/^Cek Telepon$/).click();
    await this.waitForSiteReady();
    if (!/\/search\/phone/.test(this.page.url())) {
      await this.goto('/search/phone');
    }
  }

  async goToLaporkan() {
    await this.navLink(/Laporkan Penipuan/).click();
    await this.waitForSiteReady();
    if (!/\/report/.test(this.page.url())) {
      await this.goto('/report/');
    }
  }
}
