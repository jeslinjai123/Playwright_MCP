import { type Page } from '@playwright/test';

export class AddEmployeePage {
  constructor(private readonly page: Page) {}

  async addEmployee(firstName: string, lastName: string): Promise<void> {
    await this.page.getByPlaceholder('First Name').fill(firstName);
    await this.page.getByPlaceholder('Last Name').fill(lastName);
    await this.page.getByRole('button', { name: 'Save' }).click();
  }
}
