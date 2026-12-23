import type { BreakpointRegistry } from "../breakpoint-registry";
import type { FontFamilyTokenGenerator } from "../tokens/font-family-token-generator";
import type { TokenConfigType } from "../tokens/template";
import { UtilityGenerator } from "./template";

export class FontFamilyUtilityGenerator extends UtilityGenerator {
  config: TokenConfigType;

  constructor(breakpointRegistry: BreakpointRegistry, FontFamilyTokenGenerator: FontFamilyTokenGenerator) {
    super(breakpointRegistry);
    this.config = FontFamilyTokenGenerator.getConfig();
  }

  css() {
    return this.responsive((prefix) =>
      this.tokenRules("font-family-", ["font-family"], (key) => `[data-${prefix}ff='${key}']`),
    );
  }

  toTypeScript() {
    return this.attributes(["ff"], this.union(this.config, "font-family-"));
  }
}
