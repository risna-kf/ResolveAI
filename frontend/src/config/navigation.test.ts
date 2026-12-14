import { describe, expect, it } from "vitest";
import { isNavItemActive, PORTAL_CONFIGS, PORTAL_LIST } from "./navigation";

describe("navigation configuration", () => {
  it("defines all three enterprise portals", () => {
    expect(PORTAL_LIST.map((portal) => portal.key)).toEqual(["employee", "support", "admin"]);
  });

  it("assigns unique routes within every portal", () => {
    for (const portal of Object.values(PORTAL_CONFIGS)) {
      const hrefs = portal.navItems.map((item) => item.href);
      expect(new Set(hrefs).size).toBe(hrefs.length);
      expect(hrefs[0]).toBe(portal.basePath);
    }
  });

  it("matches active portal root and nested sub-routes accurately", () => {
    expect(isNavItemActive("/employee", "/employee", "/employee")).toBe(true);
    expect(isNavItemActive("/employee/tickets", "/employee", "/employee")).toBe(false);
    expect(isNavItemActive("/employee/tickets", "/employee/tickets", "/employee")).toBe(true);
    expect(isNavItemActive("/employee/tickets/123", "/employee/tickets", "/employee")).toBe(true);
  });
});
