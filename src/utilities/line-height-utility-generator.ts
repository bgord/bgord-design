import type { BreakpointRegistry } from "../breakpoint-registry";
import type { LineHeightTokenGenerator } from "../tokens/line-height-token-generator";
import type { TokenConfigType } from "../tokens/template";
import { UtilityGenerator } from "./template";

export class LineHeightUtilityGenerator extends UtilityGenerator {
  config: TokenConfigType;

  constructor(breakpointRegistry: BreakpointRegistry, LineHeightTokenGenerator: LineHeightTokenGenerator) {
    super(breakpointRegistry);
    this.config = LineHeightTokenGenerator.getConfig();
  }

  css() {
    return this.responsive((prefix) =>
      this.tokenRules("line-height-", ["line-height"], (key) => `[data-${prefix}lh='${key}']`),
    );
  }

  toTypeScript() {
    return this.attributes(["lh"], this.union(this.config, "line-height-"));
  }
}
