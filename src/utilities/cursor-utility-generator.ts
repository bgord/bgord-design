import type { BreakpointRegistry } from "../breakpoint-registry";
import type { StateRegistry } from "../state-registry";
import { CssRuleRegular } from "./css-rule.strategy";
import { UtilityGenerator } from "./template";

export class CursorUtilityGenerator extends UtilityGenerator {
  config = { wait: "wait", auto: "auto", pointer: "pointer", "not-allowed": "not-allowed" };

  constructor(
    breakpointRegistry: BreakpointRegistry,
    readonly stateRegistry: StateRegistry,
  ) {
    super(breakpointRegistry);
  }

  css() {
    return this.responsive((prefix) =>
      this.stateRegistry.stateful((state, pseudo) =>
        Object.entries(this.config).map(
          ([key, value]) =>
            new CssRuleRegular(`[data-${prefix}${state}cursor='${key}']${pseudo}`, { cursor: value }),
        ),
      ),
    );
  }

  toTypeScript() {
    return this.attributes(
      ["cursor", ...this.stateRegistry.entries.map(([state]) => `${state}-cursor`)],
      this.union(this.config),
    );
  }
}
