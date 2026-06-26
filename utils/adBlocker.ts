import {Page} from "@playwright/test";

export default async function blockAds (page : Page) : Promise<void> {
    let blockedFragments : string[] = ["doubleclick", "google-analytics", "googlesyndication", "googleadservices"]

    await page.route("**/*", route => {
        let url : string= route.request().url().toLowerCase();
        if (blockedFragments.some(b => url.includes(b))) {
            route.abort();
        }
        else {
            route.continue();
        }
    })
}