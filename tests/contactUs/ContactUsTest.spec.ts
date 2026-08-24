import { test } from '../fixtures';
import { MainPage } from '../../pages/MainPage';

test('Fill up form, sent it and assert it has been send correctly', async ({ page }) => {
  const name: string = 'John Doe';
  const email: string = 'john.doe@example.com';
  const subject: string = 'Test subject';
  const message: string = 'This is a test message';
  const mainPage = new MainPage(page);
  const contactUsPage = await mainPage.goToContactUsForm();
  await contactUsPage.fillUpFormAndSubmit(name, email, subject, message);
  await contactUsPage.assertSuccessMessage();
});
