import { test, expect } from '@playwright/test';
import { PhoneSearchPage } from '../pages/phone-search.page';
import { SAMPLE_PHONE } from '../fixtures/test-data';

test.describe('Search telepon', () => {
  test('user can search a phone number from the phone search page', async ({ page }) => {
    const phoneSearch = new PhoneSearchPage(page);

    await phoneSearch.open();
    await phoneSearch.expectLoaded();
    await phoneSearch.searchPhone(SAMPLE_PHONE);

    await expect(page).toHaveURL(/\/(account|phone|search)/i);
    await expect(
      page.getByRole('heading', { name: new RegExp(SAMPLE_PHONE.replace(/^0/, '')) }).or(
        page.getByRole('heading', { name: new RegExp(SAMPLE_PHONE) }),
      ).or(page.getByText(new RegExp(SAMPLE_PHONE))),
    ).toBeVisible();
  });
});
