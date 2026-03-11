import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Salesforce Login Test', async ({ page }) => {

  const login = new LoginPage(page);

  await login.login();

});