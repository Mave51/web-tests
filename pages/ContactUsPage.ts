import { expect, Locator, Page } from '@playwright/test';
import path from 'path';

export class ContactUsPage {
  readonly page: Page;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly subjectInput: Locator;
  readonly messageInput: Locator;
  readonly chooseFileButton: Locator;
  readonly submitButton: Locator;
  readonly successMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nameInput = page.getByRole('textbox', { name: 'Name' });
    this.emailInput = page.getByRole('textbox', { name: 'Email', exact: true });
    this.subjectInput = page.getByRole('textbox', { name: 'Subject' });
    this.messageInput = page.getByRole('textbox', { name: 'Your Message Here' });
    this.chooseFileButton = page.getByRole('button', { name: 'Choose File' });
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.successMessage = page.locator('#contact-page').getByText('Success! Your details have');
  }

  async fillUpFormAndSubmit(
    name: string,
    email: string,
    subject: string,
    message: string,
  ): Promise<ContactUsPage> {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.subjectInput.fill(subject);
    await this.messageInput.fill(message);
    const fileChooserPromise = this.page.waitForEvent('filechooser');
    await this.chooseFileButton.click();
    const fileChooser = await fileChooserPromise;
    await fileChooser.setFiles(path.resolve('testData/myfile.pdf'));
    this.page.on('dialog', (dialog) => dialog.accept());
    await this.submitButton.click();
    return this;
  }

  async assertSuccessMessage(): Promise<void> {
    await expect(this.successMessage).toHaveText(
      'Success! Your details have been submitted successfully.',
    );
  }
}
