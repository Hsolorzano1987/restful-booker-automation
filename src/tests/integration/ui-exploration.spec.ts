import { test } from "@playwright/test";

import { HomePage } from "../../pages/HomePage";

test("UI Exploration", async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.open();

  //await page.pause();
});
