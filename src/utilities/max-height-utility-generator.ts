import type { BreakpointRegistry } from "../breakpoint-registry";
import type { BreakpointTokenGenerator } from "../tokens/breakpoint-token-generator";
import { CssRuleRegular } from "./css-rule.strategy";
import { UtilityGenerator } from "./template";

export class MaxHeightUtilityGenerator extends UtilityGenerator {
  config = { "100%": "100%", unset: "unset" };

  constructor(breakpointRegistry: BreakpointRegistry, BreakpointTokenGenerator: BreakpointTokenGenerator) {
    super(breakpointRegistry);
    this.config = { ...this.config, ...BreakpointTokenGenerator.getConfig() };
  }

  css() {
    return this.responsive((prefix) =>
      Object.entries(this.config).map(
        ([variable, value]) =>
          new CssRuleRegular(`[data-${prefix}maxh='${variable.replace("breakpoint-", "")}']`, {
            "max-height": value,
          }),
      ),
    );
  }

  toTypeScript() {
    return this.attributes(["maxh"], this.union(this.config, "breakpoint-"));
  }
}
