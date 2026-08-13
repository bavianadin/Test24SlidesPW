import { test } from '@playwright/test';
import { ReportPage } from '../pages/report.page';

test.describe('Report form UI', () => {
  test('user can open report page and choose rekening report type', async ({ page }) => {
    const report = new ReportPage(page);

    await report.open();
    await report.expectLoaded();
    await report.chooseRekeningReport();
    await report.expectRekeningStepVisible();
  });
});
