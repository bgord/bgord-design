import type { BreakpointRegistry } from "../breakpoint-registry";
import type { BorderStyleTokenGenerator } from "../tokens/border-style-token-generator";
import type { TokenConfigType } from "../tokens/template";
import { UtilityGenerator } from "./template";

export class BorderStyleUtilityGenerator extends UtilityGenerator {
  config: TokenConfigType;

  /* Order matters: the generic side goes first, so the specific ones can override it. */
  private readonly sides = {
    bs: ["border-style"],
    bsx: ["border-left-style", "border-right-style"],
    bsy: ["border-top-style", "border-bottom-style"],
    bst: ["border-top-style"],
    bsr: ["border-right-style"],
    bsb: ["border-bottom-style"],
    bsl: ["border-left-style"],
  };

  constructor(breakpointRegistry: BreakpointRegistry, BorderStyleTokenGenerator: BorderStyleTokenGenerator) {
    super(breakpointRegistry);
    this.config = BorderStyleTokenGenerator.getConfig();
  }

  css() {
    return this.responsive((prefix) =>
      Object.entries(this.sides).flatMap(([side, properties]) =>
        this.tokenRules("border-style-", properties, (key) => `[data-${prefix}${side}='${key}']`),
      ),
    );
  }

  toTypeScript() {
    return this.attributes(Object.keys(this.sides), this.union(this.config, "border-style-"));
  }
}
