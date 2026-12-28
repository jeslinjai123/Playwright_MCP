import { test, expect } from '@playwright/test';
import { AddEmployeePage } from '../pages/AddEmployeePage.js';
import { EmployeeProfilePage } from '../pages/EmployeeProfilePage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { PIMPage } from '../pages/PIMPage.js';

test('adds an employee and displays their profile', async ({ page }) => {
  test.setTimeout(60_000);

  const loginPage = new LoginPage(page);
  const pimPage = new PIMPage(page);
  const addEmployeePage = new AddEmployeePage(page);
  const employeeProfilePage = new EmployeeProfilePage(page);

  await loginPage.open();
  await loginPage.login('Admin', 'admin123');
  await expect(page).toHaveURL(/\/dashboard\/index/);

  await pimPage.openModule();
  await expect(page).toHaveURL(/\/pim\/viewEmployeeList/);
  await pimPage.openAddEmployee();
  await expect(page).toHaveURL(/\/pim\/addEmployee/);

  await addEmployeePage.addEmployee('John123', 'Doe456');

  await expect(page).toHaveURL(/\/pim\/viewPersonalDetails\/empNumber\/\d+/);
  await expect(employeeProfilePage.employeeName).toBeVisible();
});
