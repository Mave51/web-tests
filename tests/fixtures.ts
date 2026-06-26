import adBlocker from "../utils/adBlocker";
import { test as base, expect } from '@playwright/test';

export const test = base.extend({
    page: async({page}, use) => {
        await adBlocker(page);
        await page.goto('/');
        await use(page);
    }
});

export {expect};