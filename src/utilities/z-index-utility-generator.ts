import type { BreakpointRegistry } from "../breakpoint-registry";
import type { TokenConfigType } from "../tokens/template";
import type { ZIndexTokenGenerator } from "../tokens/z-index-token-generator";
import { UtilityGenerator } from "./template";

export class ZIndexUtilityGenerator extends UtilityGenerator {
  config: TokenConfigType;

  constructor(breakpointRegistry: BreakpointRegistry, ZIndexTokenGenerator: ZIndexTokenGenerator) {
    super(breakpointRegistry);
    this.config = ZIndexTokenGenerator.getConfig();
  }

  css() {
    return this.responsive((prefix) =>
      this.tokenRules("z-index-", ["z-index"], (key) => `[data-${prefix}z='${key}']`),
    );
  }

  toTypeScript() {
    return this.attributes(["z"], this.union(this.config, "z-index-"));
  }
}
