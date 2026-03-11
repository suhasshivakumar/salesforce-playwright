import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  testDir: './tests',

  testMatch: /.*\.spec\.ts/,   // ⭐ Force Playwright to detect .spec.ts files

  timeout: 60000,

  use: {
    headless: false,
    baseURL: process.env.SF_URL,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },

  reporter: [['list'], ['html']]
});