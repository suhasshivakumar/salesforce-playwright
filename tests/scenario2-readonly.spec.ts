import { test, expect } from '@playwright/test';

test('Scenario 2: Read-Only Platform User Access', async ({ page }) => {

  const opportunityName = process.env.OPPORTUNITY_NAME;
  const username = process.env.PLATFORM_USERNAME;
  const password = process.env.PLATFORM_PASSWORD;

  if (!username || !password) {
    throw new Error('Platform user credentials missing in .env');
  }

  // Login as Platform User
  await page.goto(process.env.SF_URL!);

  await page.fill('#username', username);
  await page.fill('#password', password);
  await page.click('#Login');

  // Navigate to Opportunities
  await page.goto(`${process.env.SF_URL}/lightning/o/Opportunity/home`);

  // Open Opportunity created in Scenario 1
  await page.getByRole('link', { name: opportunityName! }).first().click();

  // Validate opportunity visible
  await expect(
    page.getByRole('heading', { name: opportunityName! })
  ).toBeVisible();

  // Validate Opportunity Edit button NOT available
  await expect(
    page.getByRole('button', { name: 'Edit', exact: true })
  ).toHaveCount(0);

});