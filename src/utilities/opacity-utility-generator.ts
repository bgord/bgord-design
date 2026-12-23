import type { BreakpointRegistry } from "../breakpoint-registry";
import type { StateRegistry } from "../state-registry";
import type { OpacityTokenGenerator } from "../tokens/opacity-token-generator";
import type { TokenConfigType } from "../tokens/template";
import { UtilityGenerator } from "./template";

export class OpacityUtilityGenerator extends UtilityGenerator {
  config: TokenConfigType;

  constructor(
    breakpointRegistry: BreakpointRegistry,
    readonly stateRegistry: StateRegistry,
    OpacityTokenGenerator: OpacityTokenGenerator,
  ) {
    super(breakpointRegistry);
    this.config = OpacityTokenGenerator.getConfig();
  }

  css() {
    return this.responsive((prefix) =>
      this.stateRegistry.stateful((state, pseudo) =>
        this.tokenRules(
          "opacity-",
          ["opacity"],
          (key) => `[data-${prefix}${state}opacity='${key}']${pseudo}`,
        ),
      ),
    );
  }

  toTypeScript() {
    return this.attributes(
      ["opacity", ...this.stateRegistry.entries.map(([state]) => `${state}-opacity`)],
      this.union(this.config, "opacity-"),
    );
  }
}
