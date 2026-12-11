import { expect, test } from "vitest";
import { automation, relaunch } from "../../src/lib/tools/calculators";

test("automation subtracts review time and recurring costs, including losses", () => {
  expect(automation(120, 12, 4, 45, 60)).toEqual({ hours: 16, monthly: 660, annual: 7920 });
  expect(automation(60, 2, 3, 40, 10)).toEqual({ hours: -1, monthly: -50, annual: -600 });
});

test("relaunch rounds up orders, enquiries and monthly target separately", () => {
  expect(relaunch(1001, 500, 35, 4)).toEqual({ orders: 3, enquiries: 9, perMonth: 3 });
  expect(relaunch(6000, 500, 25, 12)).toEqual({ orders: 12, enquiries: 48, perMonth: 4 });
});
