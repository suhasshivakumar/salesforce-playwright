import { Page } from '@playwright/test';

export class LoginPage {

 constructor(private page: Page) {}

 async login() {

   await this.page.goto(process.env.SF_URL!);

   await this.page.locator('#username').fill(process.env.SF_USERNAME!);
   await this.page.locator('#password').fill(process.env.SF_PASSWORD!);

   await this.page.locator('#Login').click();

   await this.page.waitForSelector('div[role="navigation"]', { timeout: 60000 });

 }

}