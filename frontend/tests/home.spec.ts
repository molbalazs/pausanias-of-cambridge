import { expect, test } from "@playwright/test";

test("home page says hello", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Pausanias of Cambridge");
  await expect(page.getByRole("heading", { name: "Pausanias of Cambridge" })).toBeVisible();
  await expect(page.getByText("Hello, world.")).toBeVisible();
});
