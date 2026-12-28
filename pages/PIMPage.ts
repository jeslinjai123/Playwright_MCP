import { type Page } from '@playwright/test';

export class PIMPage {
  constructor(private readonly page: Page) {}

  async openModule(): Promise<void> {
    await this.page.getByText('PIM', { exact: true }).click();
  }

  async openAddEmployee(): Promise<void> {
    await this.page.getByRole('link', { name: 'Add Employee' }).click();
  }
}
