import type { BreakpointRegistry } from "../breakpoint-registry";
import { CssRuleRegular, type CssRuleStrategy } from "./css-rule.strategy";
import { UtilityGenerator } from "./template";

export class StackUtilityGenerator extends UtilityGenerator {
  config = { x: "x", y: "y" };

  constructor(readonly breakpointRegistry: BreakpointRegistry) {
    super("Stack utilities");
  }

  css() {
    const config = Object.entries(this.config);

    let result = "";

    const regular: Array<CssRuleStrategy> = [];

    for (const [key] of config) {
      if (key === "x") {
        regular.push(
          new CssRuleRegular(`[data-stack='${key}']`, {
            display: "flex",
            "flex-direction": "row",
            "align-items": "center",
          }),
        );
      }

      if (key === "y") {
        regular.push(
          new CssRuleRegular(`[data-stack='${key}']`, {
            display: "flex",
            "flex-direction": "column",
          }),
        );
      }
    }

    result += this.rules(regular);

    for (const [name, breakpoint] of this.breakpointRegistry.entries) {
      const responsive: Array<CssRuleRegular> = [];

      result += `@media (max-width: ${breakpoint}px) { `;

      for (const [key] of config) {
        if (key === "x") {
          responsive.push(
            new CssRuleRegular(`[data-${name}-stack='${key}']`, {
              display: "flex",
              "flex-direction": "row",
              "align-items": "center",
            }),
          );
        }

        if (key === "y") {
          responsive.push(
            new CssRuleRegular(`[data-${name}-stack='${key}']`, {
              display: "flex",
              "flex-direction": "column",
            }),
          );
        }
      }

      result += this.rules(responsive);

      result += "}";
    }

    return result;
  }

  toTypeScript() {
    const type = Object.keys(this.config)
      .map((key) => `"${key}"`)
      .join(" | ");

    return this.attributes(
      ["stack", ...this.breakpointRegistry.entries.map(([name]) => `${name}-stack`)],
      type,
    );
  }
}
