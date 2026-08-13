import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class ReportPage extends BasePage {
  readonly heading: Locator;
  readonly rekeningOption: Locator;
  readonly teleponOption: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { level: 1, name: /Lapor Penipuan Online/i });
    this.rekeningOption = page.getByRole('button', { name: /Nomor Rekening/i });
    this.teleponOption = page.getByRole('button', { name: /Nomor Telepon/i });
  }

  async open() {
    await this.goto('/report/');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/\/report\/?/, { timeout: 30_000 });
    await expect(this.heading).toBeVisible({ timeout: 30_000 });
    await expect(this.rekeningOption.first()).toBeVisible();
  }

  async chooseRekeningReport() {
    await this.rekeningOption.first().click();
  }

  async expectRekeningStepVisible() {
    const rekeningFields = this.page
      .getByText(/Nomor Rekening|Nama Pemilik|Bank|Laporkan nomor rekening/i)
      .first();
    await expect(rekeningFields).toBeVisible({ timeout: 30_000 });
  }
}
