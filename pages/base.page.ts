import { Locator, Page, expect } from '@playwright/test';

export abstract class BasePage {
  readonly page: Page;
  readonly logo: Locator;
  readonly loginLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logo = page.getByRole('link', { name: /Logo Kredibel|Kredibel/i }).first();
    this.loginLink = page.getByRole('link', { name: 'Login' }).first();
  }

  async waitForSiteReady() {
    await expect
      .poll(
        async () => {
          const url = this.page.url();
          if (/__cf_chl|cdn-cgi\/challenge/i.test(url)) {
            return false;
          }

          const text = await this.page.locator('body').innerText().catch(() => '');
          if (!text || text.trim().length < 40) {
            return false;
          }

          const blocked =
            /Melakukan verifikasi|Just a moment|Verify you are human|Verifikasi bahwa Anda adalah manusia|Checking your browser|Attention Required/i.test(
              text,
            );
          return !blocked;
        },
        {
          message: 'Waiting for Cloudflare challenge to clear',
          timeout: 90_000,
          intervals: [1_000, 2_000, 3_000],
        },
      )
      .toBeTruthy();
  }

  async goto(path: string = '/') {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
    await this.waitForSiteReady();
  }

  async openLogin() {
    await this.goto('/login');
  }

  navLink(name: string | RegExp): Locator {
    return this.page.getByRole('link', { name }).first();
  }
}
