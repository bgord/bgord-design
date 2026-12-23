import type { BreakpointRegistry } from "../breakpoint-registry";
import type { FocusRingTokenGenerator } from "../tokens/focus-ring-token-generator";
import type { TokenConfigType } from "../tokens/template";
import { CssRuleRegular } from "./css-rule.strategy";
import { UtilityGenerator } from "./template";

export class FocusRingUtilityGenerator extends UtilityGenerator {
  config: TokenConfigType;

  constructor(breakpointRegistry: BreakpointRegistry, FocusRingTokenGenerator: FocusRingTokenGenerator) {
    super(breakpointRegistry);
    this.config = FocusRingTokenGenerator.getConfig();
  }

  css() {
    return this.responsive((prefix) =>
      Object.entries(this.config).map(
        ([variable, value]) =>
          new CssRuleRegular(
            `[data-${prefix}focus-ring='${variable.replace("focus-ring-", "")}']:focus-visible`,
            {
              outline: `var(--border-width-thin) var(--border-style-solid) ${value}`,
              "outline-offset": "var(--border-width-thin)",
            },
          ),
      ),
    );
  }

  toTypeScript() {
    return this.attributes(["focus-ring"], this.union(this.config, "focus-ring-"));
  }
}
