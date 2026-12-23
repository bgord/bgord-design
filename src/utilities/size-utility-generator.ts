import type { BreakpointRegistry } from "../breakpoint-registry";
import type { SizeTokenGenerator } from "../tokens/size-token-generator";
import type { TokenConfigType } from "../tokens/template";
import { UtilityGenerator } from "./template";

export class SizeUtilityGenerator extends UtilityGenerator {
  config: TokenConfigType;

  constructor(breakpointRegistry: BreakpointRegistry, SizeTokenGenerator: SizeTokenGenerator) {
    super(breakpointRegistry);
    this.config = SizeTokenGenerator.getConfig();
  }

  css() {
    return this.responsive((prefix) =>
      this.tokenRules("size-", ["height", "width"], (key) => `[data-${prefix}size='${key}']`),
    );
  }

  toTypeScript() {
    return this.attributes(["size"], this.union(this.config, "size-"));
  }
}
