import { expect, test } from "@playwright/test";

test.describe("ResolveAI portal navigation", () => {
  test("navigates from landing page across employee, support, admin, and login routes", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", {
        name: /Intelligent IT support across employees, engineers, and administrators/i,
      })
    ).toBeVisible();

    await page.getByRole("link", { name: /Enter Employee Portal/i }).click();
    await expect(page).toHaveURL(/\/employee$/);
    await expect(page.getByRole("heading", { name: "Employee Dashboard" })).toBeVisible();

    await page.getByRole("link", { name: "My Tickets" }).click();
    await expect(page).toHaveURL(/\/employee\/tickets$/);
    await expect(page.getByRole("heading", { name: "My Tickets" })).toBeVisible();

    await page
      .getByRole("navigation", { name: "Portal switcher" })
      .getByRole("link", {
        name: "IT Support",
      })
      .click();
    await expect(page).toHaveURL(/\/support$/);
    await expect(page.getByRole("heading", { name: "IT Support Dashboard" })).toBeVisible();

    await page
      .getByRole("navigation", { name: "Portal switcher" })
      .getByRole("link", {
        name: "Admin",
      })
      .click();
    await expect(page).toHaveURL(/\/admin$/);
    await expect(page.getByRole("heading", { name: "Administrator Dashboard" })).toBeVisible();

    await page.getByRole("link", { name: "Login Preview" }).click();
    await expect(page).toHaveURL(/\/login$/);
    await expect(page.getByRole("heading", { name: /Sign in to ResolveAI/i })).toBeVisible();
  });
});
