import type { BreakpointRegistry } from "../breakpoint-registry";
import type { LetterSpacingTokenGenerator } from "../tokens/letter-spacing-token-generator";
import type { TokenConfigType } from "../tokens/template";
import { UtilityGenerator } from "./template";

export class LetterSpacingUtilityGenerator extends UtilityGenerator {
  config: TokenConfigType;

  constructor(
    breakpointRegistry: BreakpointRegistry,
    LetterSpacingTokenGenerator: LetterSpacingTokenGenerator,
  ) {
    super(breakpointRegistry);
    this.config = LetterSpacingTokenGenerator.getConfig();
  }

  css() {
    return this.responsive((prefix) =>
      this.tokenRules("letter-spacing-", ["letter-spacing"], (key) => `[data-${prefix}ls='${key}']`),
    );
  }

  toTypeScript() {
    return this.attributes(["ls"], this.union(this.config, "letter-spacing-"));
  }
}
