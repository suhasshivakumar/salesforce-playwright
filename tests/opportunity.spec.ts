import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { AccountPage } from '../pages/AccountPage';
import { OpportunityPage } from '../pages/OpportunityPage';

test('Scenario 1: Opportunity Creation and Validation', async ({ page }) => {

  const login = new LoginPage(page);
  const account = new AccountPage(page);
  const opportunity = new OpportunityPage(page);

  const accountName = 'A1';
  const opportunityName = `Automation Opportunity ${Date.now()}`;

  // Step 1 — Login
  await login.login();

  // Step 2 — Create Account
  await account.createAccount(accountName);

  // Step 3 & 4 — Create Opportunity
  await opportunity.createOpportunity(opportunityName, '10');

  // Wait for Opportunity page
  await expect(page.getByRole('heading', { name: opportunityName })).toBeVisible();

  // Step 5 — Validate Stage
  const stagePath = page.getByRole('listbox', { name: 'Path Options' });

  await expect(
    stagePath.getByRole('option', { name: 'Prospecting', selected: true })
  ).toBeVisible();

  // Step 6 — Navigate back to Account
  await page.goto(`${process.env.SF_URL}/lightning/o/Account/home`);

  await page.getByRole('link', { name: accountName }).first().click();

  await page.getByRole('tab', { name: 'Related' }).click();

  // Validate opportunity exists
  const opportunityLink = page.getByRole('link', { name: opportunityName });

  await expect(opportunityLink).toBeVisible();

  // Open opportunity again
  await opportunityLink.click();

  // Validate opportunity page again
  await expect(page.getByRole('heading', { name: opportunityName })).toBeVisible();

});