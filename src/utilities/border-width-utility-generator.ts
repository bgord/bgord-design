import type { BreakpointRegistry } from "../breakpoint-registry";
import type { BorderWidthTokenGenerator } from "../tokens/border-width-token-generator";
import type { TokenConfigType } from "../tokens/template";
import { UtilityGenerator } from "./template";

export class BorderWidthUtilityGenerator extends UtilityGenerator {
  config: TokenConfigType;

  /* Order matters: the generic side goes first, so the specific ones can override it. */
  private readonly sides = {
    bw: ["border-width"],
    bwx: ["border-left-width", "border-right-width"],
    bwy: ["border-top-width", "border-bottom-width"],
    bwt: ["border-top-width"],
    bwr: ["border-right-width"],
    bwb: ["border-bottom-width"],
    bwl: ["border-left-width"],
  };

  constructor(breakpointRegistry: BreakpointRegistry, BorderWidthTokenGenerator: BorderWidthTokenGenerator) {
    super(breakpointRegistry);
    this.config = BorderWidthTokenGenerator.getConfig();
  }

  css() {
    return this.responsive((prefix) =>
      Object.entries(this.sides).flatMap(([side, properties]) =>
        this.tokenRules("border-width-", properties, (key) => `[data-${prefix}${side}='${key}']`),
      ),
    );
  }

  toTypeScript() {
    return this.attributes(Object.keys(this.sides), this.union(this.config, "border-width-"));
  }
}
