import { describe, expect, test } from "bun:test";
import { StateRegistry } from "../src/state-registry";
import { CssRuleRegular } from "../src/utilities/css-rule.strategy";

describe("StateRegistry", () => {
  test("entries - all", () => {
    const states = new StateRegistry({ hover: true, focus: true, active: true });

    expect(states.entries).toEqual([
      ["hover", ":hover:not(:disabled)"],
      ["focus", ":focus-visible"],
      ["active", ":active"],
    ]);
  });

  test("entries - none", () => {
    const states = new StateRegistry({});

    expect(states.entries).toEqual([]);
  });

  test("stateful", () => {
    const states = new StateRegistry({ hover: true, focus: true });

    const rules = states.stateful((prefix, pseudo) => [
      new CssRuleRegular(`[data-${prefix}z='1']${pseudo}`, { "z-index": "1" }),
    ]);

    expect(rules.map((rule) => rule.get())).toEqual([
      "[data-z='1'] { z-index: 1; }",
      "@media (hover: hover) { [data-hover-z='1']:hover:not(:disabled) { z-index: 1; } }",
      "[data-focus-z='1']:focus-visible { z-index: 1; }",
    ]);
  });

  test("stateful - none", () => {
    const states = new StateRegistry({});

    const rules = states.stateful((prefix, pseudo) => [
      new CssRuleRegular(`[data-${prefix}z='1']${pseudo}`, { "z-index": "1" }),
    ]);

    expect(rules.map((rule) => rule.get())).toEqual(["[data-z='1'] { z-index: 1; }"]);
  });
});
