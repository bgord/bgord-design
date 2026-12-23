import type { BreakpointRegistry } from "../breakpoint-registry";
import type { RadiusTokenGenerator } from "../tokens/radius-token-generator";
import type { TokenConfigType } from "../tokens/template";
import { UtilityGenerator } from "./template";

export class RadiusUtilityGenerator extends UtilityGenerator {
  config: TokenConfigType;

  constructor(breakpointRegistry: BreakpointRegistry, RadiusTokenGenerator: RadiusTokenGenerator) {
    super(breakpointRegistry);
    this.config = RadiusTokenGenerator.getConfig();
  }

  css() {
    return this.responsive((prefix) =>
      this.tokenRules("radius-", ["border-radius"], (key) => `[data-${prefix}br='${key}']`),
    );
  }

  toTypeScript() {
    return this.attributes(["br"], this.union(this.config, "radius-"));
  }
}
