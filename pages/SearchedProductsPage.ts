import {Locator, Page} from "@playwright/test";
import {ProductDetailsPage} from "./ProductDetailsPage";


export class SearchedProductsPage {
    readonly page: Page;
    readonly viewProductButton: Locator;

    constructor(page: Page) {
        this.page = page;
    }

    async viewProduct(productName: string): Promise<ProductDetailsPage> {
        await this.page
            .locator('.col-sm-4')
            .filter({ hasText: productName })
            .first()
            .getByRole('link', { name: /View Product/i })
            .click();

        await this.page.waitForURL(/\/product_details\/\d+/);
        return new ProductDetailsPage(this.page);
    }

}