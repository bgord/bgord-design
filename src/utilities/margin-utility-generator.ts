import type { BreakpointRegistry } from "../breakpoint-registry";
import type { SpacingTokenGenerator } from "../tokens/spacing-token-generator";
import type { TokenConfigType } from "../tokens/template";
import { UtilityGenerator } from "./template";

export class MarginUtilityGenerator extends UtilityGenerator {
  config: TokenConfigType;

  /* Order matters: the generic side goes first, so the specific ones can override it. */
  private readonly sides = {
    m: ["margin"],
    mx: ["margin-left", "margin-right"],
    my: ["margin-top", "margin-bottom"],
    mt: ["margin-top"],
    mr: ["margin-right"],
    mb: ["margin-bottom"],
    ml: ["margin-left"],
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
    return this.attributes(Object.keys(this.sides), this.union(this.config, "spacing-"));
  }
}
