import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { PhoneSearchPage } from '../pages/phone-search.page';
import { ReportPage } from '../pages/report.page';
import { LoginPage } from '../pages/login.page';

test.describe('Navigation', () => {
  test('user can navigate from home to telepon, report, and login', async ({ page }) => {
    const home = new HomePage(page);
    const phoneSearch = new PhoneSearchPage(page);
    const report = new ReportPage(page);
    const login = new LoginPage(page);

    await home.open();
    await home.expectLoaded();

    const teleponLink = home.navLink(/^Cek Telepon$/);
    const reportLink = home.navLink(/Laporkan Penipuan/);
    const loginNav = home.navLink(/^Login$/);

    await expect(teleponLink).toHaveAttribute('href', /search\/phone/);
    await expect(reportLink).toHaveAttribute('href', /report/);
    await expect(loginNav).toHaveAttribute('href', /login/);

    await phoneSearch.open();
    await phoneSearch.expectLoaded();

    await report.open();
    await report.expectLoaded();

    await login.open();
    await login.expectLoaded();
  });
});
