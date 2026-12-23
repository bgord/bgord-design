import type { BreakpointRegistry } from "../breakpoint-registry";
import type { SpacingTokenGenerator } from "../tokens/spacing-token-generator";
import type { TokenConfigType } from "../tokens/template";
import { UtilityGenerator } from "./template";

export class PositionersUtilityGenerator extends UtilityGenerator {
  config: TokenConfigType;

  /* Order matters: the generic side goes first, so the specific ones can override it. */
  private readonly sides = {
    inset: ["inset"],
    top: ["top"],
    right: ["right"],
    bottom: ["bottom"],
    left: ["left"],
  };

  constructor(breakpointRegistry: BreakpointRegistry, SpacingTokenGenerator: SpacingTokenGenerator) {
    super(breakpointRegistry);
    this.config = SpacingTokenGenerator.getConfig();
  }

  css() {
    return this.responsive((prefix) =>
      Object.entries(this.sides).flatMap(([side, properties]) =>
        this.tokenRules("spacing-", properties, (key) => `[data-${prefix}${side}='${key}']`),
      ),
    );
  }

  toTypeScript() {
    return this.attributes(["top", "right", "bottom", "left", "inset"], this.union(this.config, "spacing-"));
  }
}
