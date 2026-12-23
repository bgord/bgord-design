import type { BreakpointRegistry } from "../breakpoint-registry";
import type { StateRegistry } from "../state-registry";
import type { ShadowTokenGenerator } from "../tokens/shadow-token-generator";
import type { TokenConfigType } from "../tokens/template";
import { UtilityGenerator } from "./template";

export class ShadowUtilityGenerator extends UtilityGenerator {
  config: TokenConfigType;

  constructor(
    breakpointRegistry: BreakpointRegistry,
    readonly stateRegistry: StateRegistry,
    ShadowTokenGenerator: ShadowTokenGenerator,
  ) {
    super(breakpointRegistry);
    this.config = ShadowTokenGenerator.getConfig();
  }

  css() {
    return this.responsive((prefix) =>
      this.stateRegistry.stateful((state, pseudo) =>
        this.tokenRules(
          "shadow-",
          ["box-shadow"],
          (key) => `[data-${prefix}${state}shadow='${key}']${pseudo}`,
        ),
      ),
    );
  }

  toTypeScript() {
    return this.attributes(
      ["shadow", ...this.stateRegistry.entries.map(([state]) => `${state}-shadow`)],
      this.union(this.config, "shadow-"),
    );
  }
}
