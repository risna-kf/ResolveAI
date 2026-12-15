import { expect, test } from "@playwright/test";

test.describe("ResolveAI portal navigation and core workflows", () => {
  test("navigates across landing, portals, AI assistant approval, and admin evaluation", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", {
        name: /Intelligent IT Support\. Reimagined with AI\./i,
      })
    ).toBeVisible();

    await page.getByRole("link", { name: "Explore Demo" }).first().click();
    await expect(page).toHaveURL(/\/employee\/assistant$/);
    await expect(page.getByRole("heading", { name: "AI Support Assistant" })).toBeVisible();

    // Test human-in-the-loop ticket creation approval
    await page.getByRole("button", { name: "Approve ticket creation" }).click();
    await expect(page.getByText(/Demo ticket RA-1043 created/i).first()).toBeVisible();

    await page.getByRole("link", { name: "My Tickets", exact: true }).click();
    await expect(page).toHaveURL(/\/employee\/tickets$/);
    await expect(page.getByRole("heading", { name: "My Tickets" })).toBeVisible();

    await page
      .getByRole("navigation", { name: "Portal switcher" })
      .getByRole("link", { name: "Support", exact: true })
      .click();
    await expect(page).toHaveURL(/\/support$/);
    await expect(page.getByRole("heading", { name: "Support Operations Dashboard" })).toBeVisible();

    await page
      .getByRole("navigation", { name: "Portal switcher" })
      .getByRole("link", { name: "Admin", exact: true })
      .click();
    await expect(page).toHaveURL(/\/admin$/);
    await expect(page.getByRole("heading", { name: "Enterprise Overview" })).toBeVisible();

    await page.getByRole("link", { name: "AI Evaluation" }).first().click();
    await expect(page).toHaveURL(/\/admin\/evaluation$/);
    await expect(page.getByText("Retrieval Recall@5").first()).toBeVisible();

    await page.getByRole("link", { name: "Sign Out", exact: true }).click();
    await expect(page).toHaveURL(/\/login$/);
    await expect(page.getByRole("heading", { name: /Sign in to ResolveAI/i })).toBeVisible();
  });
});
