import { test } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { INVALID_LOGIN, LOGIN } from '../fixtures/test-data';

test.describe('Login validation', () => {
  test('empty submit keeps the user on the login page', async ({ page }) => {
    const login = new LoginPage(page);

    await login.open();
    await login.expectLoaded();
    await login.submitEmpty();
    await login.expectStillOnLogin();
  });

  test('invalid credentials keep the user on the login page', async ({ page }) => {
    const login = new LoginPage(page);

    await login.open();
    await login.expectLoaded();
    await login.login(INVALID_LOGIN.email, INVALID_LOGIN.password);
    await login.expectStillOnLogin();
  });

  test('valid credentials keep the user on the login page', async ({ page }) => {
    const login = new LoginPage(page);

    await login.open();
    await login.expectLoaded();
    await login.login(LOGIN.email, LOGIN.password);
    await login.expectStillOnLogin();
  });
});
