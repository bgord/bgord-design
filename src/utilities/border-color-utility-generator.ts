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

export class BorderColorUtilityGenerator extends UtilityGenerator {
  config: TokenConfigType;

  /* Order matters: the generic side goes first, so the specific ones can override it. */
  private readonly sides = {
    bc: ["border-color"],
    bcx: ["border-left-color", "border-right-color"],
    bcy: ["border-top-color", "border-bottom-color"],
    bct: ["border-top-color"],
    bcr: ["border-right-color"],
    bcb: ["border-bottom-color"],
    bcl: ["border-left-color"],
  };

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
        Object.entries(this.sides)
          .filter(([side]) => state === "" || side === "bc")
          .flatMap(([side, properties]) =>
            this.tokenRules(
              "color-",
              properties,
              (key) => `[data-${prefix}${state}${side}='${key}']${pseudo}`,
            ),
          ),
      ),
    );
  }

  toTypeScript() {
    return this.attributes(
      [
        "bc",
        "bct",
        "bcr",
        "bcb",
        "bcl",
        "bcx",
        "bcy",
        ...this.stateRegistry.entries.map(([state]) => `${state}-bc`),
      ],
      this.union(this.config, "color-"),
    );
  }
}
