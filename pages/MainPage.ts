import {Locator, Page} from "@playwright/test";
import {ProductsPage} from "./ProductsPage";

export class MainPage {
    readonly page: Page;
    readonly productsButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productsButton = page.getByRole("link", {name: "Products"});
    }

    async goToProductsPage() : Promise<ProductsPage> {
        await this.productsButton.click();
        return new ProductsPage(this.page);
    }
}