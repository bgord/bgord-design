import type { BreakpointRegistry } from "../breakpoint-registry";
import type { StateRegistry } from "../state-registry";
import type { AlphaTokenGenerator } from "../tokens/alpha-token-generator";
import type { BrandTokenGenerator } from "../tokens/brand-token-generator";
import type { DangerTokenGenerator } from "../tokens/danger-token-generator";
import type { GrayscaleTokenGenerator } from "../tokens/grayscale-token-generator";
import type { PositiveTokenGenerator } from "../tokens/positive-token-generator";
import type { TokenConfigType } from "../tokens/template";
import type { WarningTokenGenerator } from "../tokens/warning-token-generator";
import { UtilityGenerator } from "./template";

export class BackgroundUtilityGenerator extends UtilityGenerator {
  config: TokenConfigType;

  constructor(
    breakpointRegistry: BreakpointRegistry,
    readonly stateRegistry: StateRegistry,
    GrayscaleTokenGenerator: GrayscaleTokenGenerator,
    BrandTokenGenerator: BrandTokenGenerator,
    PositiveTokenGenerator: PositiveTokenGenerator,
    DangerTokenGenerator: DangerTokenGenerator,
    WarningTokenGenerator: WarningTokenGenerator,
    AlphaTokenGenerator: AlphaTokenGenerator,
  ) {
    super(breakpointRegistry);
    this.config = {
      ...GrayscaleTokenGenerator.getConfig(),
      ...BrandTokenGenerator.getConfig(),
      ...PositiveTokenGenerator.getConfig(),
      ...DangerTokenGenerator.getConfig(),
      ...WarningTokenGenerator.getConfig(),
      ...AlphaTokenGenerator.getConfig(),
    };
  }

  css() {
    return this.responsive((prefix) =>
      this.stateRegistry.stateful((state, pseudo) =>
        this.tokenRules("color-", ["background"], (key) => `[data-${prefix}${state}bg='${key}']${pseudo}`),
      ),
    );
  }

  toTypeScript() {
    return this.attributes(
      ["bg", ...this.stateRegistry.entries.map(([state]) => `${state}-bg`)],
      this.union(this.config, "color-"),
    );
  }
}
