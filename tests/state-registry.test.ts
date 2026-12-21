import { describe, expect, test } from "bun:test";
import { StateRegistry } from "../src/state-registry";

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
});
