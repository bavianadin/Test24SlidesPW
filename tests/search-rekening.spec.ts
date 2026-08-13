import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { AccountPage } from '../pages/account.page';
import { SAMPLE_ACCOUNT } from '../fixtures/test-data';

test.describe('Search rekening', () => {
  test('user can search a bank account from the home page', async ({ page }) => {
    const home = new HomePage(page);
    const account = new AccountPage(page);

    await home.open();
    await home.expectLoaded();
    await home.searchAccount(SAMPLE_ACCOUNT);

    await account.expectLoaded(SAMPLE_ACCOUNT);
    await account.expectPublicProfileContent();
    await expect(page).toHaveTitle(new RegExp(SAMPLE_ACCOUNT));
  });
});
