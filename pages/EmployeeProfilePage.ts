import { type Page } from '@playwright/test';

export class EmployeeProfilePage {
  constructor(private readonly page: Page) {}

  get employeeName() {
    return this.page.getByRole('heading', { name: 'John123 Doe456' });
  }
}
