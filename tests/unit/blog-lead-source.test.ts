import { describe, expect, it } from "vitest";
import { leadSource } from "../../src/lib/lead-source";

describe("first-party editorial lead sources", () => {
  it.each([
    "/blog/wordpress-betreuung-wechseln",
    "/blog/kontaktformular-sendet-nicht",
  ])("retains the specific published referrer %s", (path) => {
    expect(leadSource(path + "/")).toBe(path);
    expect(leadSource(path + "?private=hidden")).toBe("/kontakt");
  });

  it("does not accept arbitrary blog paths or external URLs", () => {
    expect(leadSource("/blog/private-draft")).toBe("/kontakt");
    expect(leadSource("https://example.test/blog/kontaktformular-sendet-nicht")).toBe("/kontakt");
  });
});
