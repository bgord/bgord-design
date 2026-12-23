import type { BreakpointRegistry } from "../breakpoint-registry";
import type { FontWeightTokenGenerator } from "../tokens/font-weight-token-generator";
import type { TokenConfigType } from "../tokens/template";
import { UtilityGenerator } from "./template";

export class FontWeightUtilityGenerator extends UtilityGenerator {
  config: TokenConfigType;

  constructor(breakpointRegistry: BreakpointRegistry, FontWeightTokenGenerator: FontWeightTokenGenerator) {
    super(breakpointRegistry);
    this.config = FontWeightTokenGenerator.getConfig();
  }

  css() {
    return this.responsive((prefix) =>
      this.tokenRules("font-weight-", ["font-weight"], (key) => `[data-${prefix}fw='${key}']`),
    );
  }

  toTypeScript() {
    return this.attributes(["fw"], this.union(this.config, "font-weight-"));
  }
}
