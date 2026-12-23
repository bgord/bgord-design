import type { BreakpointRegistry } from "../breakpoint-registry";
import type { FontSizeTokenGenerator } from "../tokens/font-size-token-generator";
import type { TokenConfigType } from "../tokens/template";
import { UtilityGenerator } from "./template";

export class FontSizeUtilityGenerator extends UtilityGenerator {
  config: TokenConfigType;

  constructor(breakpointRegistry: BreakpointRegistry, FontSizeTokenGenerator: FontSizeTokenGenerator) {
    super(breakpointRegistry);
    this.config = FontSizeTokenGenerator.getConfig();
  }

  css() {
    return this.responsive((prefix) =>
      this.tokenRules("font-size-", ["font-size"], (key) => `[data-${prefix}fs='${key}']`),
    );
  }

  toTypeScript() {
    return this.attributes(["fs"], this.union(this.config, "font-size-"));
  }
}
