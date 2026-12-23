import type { BreakpointRegistry } from "../breakpoint-registry";
import type { SpacingTokenGenerator } from "../tokens/spacing-token-generator";
import type { TokenConfigType } from "../tokens/template";
import { UtilityGenerator } from "./template";

export class GapUtilityGenerator extends UtilityGenerator {
  config: TokenConfigType;

  constructor(breakpointRegistry: BreakpointRegistry, SpacingTokenGenerator: SpacingTokenGenerator) {
    super(breakpointRegistry);
    this.config = SpacingTokenGenerator.getConfig();
  }

  css() {
    return this.responsive((prefix) =>
      this.tokenRules("spacing-", ["gap"], (key) => `[data-${prefix}gap='${key}']`),
    );
  }

  toTypeScript() {
    return this.attributes(["gap"], this.union(this.config, "spacing-"));
  }
}
