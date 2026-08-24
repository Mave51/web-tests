import { Locator, Page } from '@playwright/test';
import { ProductsPage } from './ProductsPage';
import { ContactUsPage } from './ContactUsPage';

export class MainPage {
  readonly page: Page;
  readonly productsButton: Locator;
  readonly contactUsButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productsButton = page.getByRole('link', { name: 'Products' });
    this.contactUsButton = page.getByRole('link', { name: ' Contact us' });
  }

  async goToProductsPage(): Promise<ProductsPage> {
    await this.productsButton.click();
    return new ProductsPage(this.page);
  }

  async goToContactUsForm(): Promise<ContactUsPage> {
    await this.contactUsButton.click();
    return new ContactUsPage(this.page);
  }
}
