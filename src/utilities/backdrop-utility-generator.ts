import type { BreakpointRegistry } from "../breakpoint-registry";
import type { BackdropsTokenGenerator } from "../tokens/backdrops-token-generator";
import type { TokenConfigType } from "../tokens/template";
import { UtilityGenerator } from "./template";

export class BackdropUtilityGenerator extends UtilityGenerator {
  config: TokenConfigType;

  constructor(breakpointRegistry: BreakpointRegistry, BackdropsTokenGenerator: BackdropsTokenGenerator) {
    super(breakpointRegistry);
    this.config = BackdropsTokenGenerator.getConfig();
  }

  css() {
    return this.responsive((prefix) =>
      this.tokenRules("backdrop-", ["background"], (key) => `[data-${prefix}backdrop='${key}']::backdrop`),
    );
  }

  toTypeScript() {
    return this.attributes(["backdrop"], this.union(this.config, "backdrop-"));
  }
}
