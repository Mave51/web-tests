import { type Locator, type Page } from '@playwright/test';
import {SearchedProductsPage} from "./SearchedProductsPage";

export class ProductsPage {
    readonly page: Page;
    readonly searchInput: Locator;
    readonly searchInputSearchIcon: Locator;

    constructor(page: Page) {
        this.page = page;
        this.searchInput = page.locator('#search_product');
        this.searchInputSearchIcon = page.locator('#submit_search');
    }

    async searchForProduct(productName: string) : Promise<SearchedProductsPage> {
        await this.searchInput.fill(productName)
        await this.searchInputSearchIcon.click()
        return new SearchedProductsPage(this.page)
    }

}