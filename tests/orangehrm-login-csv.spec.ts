import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parse } from 'csv-parse/sync';
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

interface LoginCase {
  Username: string;
  Password: string;
  Expected: 'Dashboard' | 'Invalid credentials';
}

const loginCases = parse<LoginCase>(
  readFileSync(resolve(process.cwd(), 'test_data', 'loginData.csv'), 'utf8'),
  {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  },
);

test.describe('OrangeHRM CSV-driven login validation', () => {
  test.afterEach(async ({}, testInfo) => {
    console.log(`[${testInfo.status?.toUpperCase()}] ${testInfo.title}`);
  });

  for (const loginCase of loginCases) {
    test(`username "${loginCase.Username}" expects "${loginCase.Expected}"`, async ({ page }) => {
      const loginPage = new LoginPage(page);

      await loginPage.open();
      await loginPage.login(loginCase.Username, loginCase.Password);

      if (loginCase.Expected === 'Dashboard') {
        await expect(page).toHaveURL(/\/dashboard\/index/);
        await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
      } else {
        await expect(page.getByText(loginCase.Expected, { exact: true })).toBeVisible();
      }
    });
  }
});
