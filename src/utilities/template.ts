import type { BreakpointRegistry } from "../breakpoint-registry";
import { CssRuleMedia, CssRuleRegular, type CssRuleStrategy } from "./css-rule.strategy";

export abstract class UtilityGenerator {
  abstract config: Record<string, unknown>;

  constructor(readonly breakpointRegistry: BreakpointRegistry) {}

  abstract css(): string;

  abstract toTypeScript(): string;

  protected responsive(render: (prefix: string) => ReadonlyArray<CssRuleStrategy>): string {
    const breakpoints = this.breakpointRegistry.entries.map(
      ([name, width]) => new CssRuleMedia(`(max-width: ${width}px)`, render(`${name}-`)),
    );

    return [...render(""), ...breakpoints].map((rule) => rule.get()).join("\n");
  }

  protected tokenRules(
    token: string,
    properties: ReadonlyArray<string>,
    selector: (key: string) => string,
  ): Array<CssRuleStrategy> {
    return Object.keys(this.config).map(
      (variable) =>
        new CssRuleRegular(
          selector(variable.replace(token, "")),
          Object.fromEntries(properties.map((property) => [property, `var(--${variable})`])),
        ),
    );
  }

  protected union(config: Record<string, unknown>, token = ""): string {
    return Object.keys(config)
      .map((key) => `"${key.replace(token, "")}"`)
      .join(" | ");
  }

  protected attributes(names: ReadonlyArray<string>, type: string): string {
    const responsive = names.flatMap((name) =>
      this.breakpointRegistry.entries.map(([breakpoint]) => `${breakpoint}-${name}`),
    );

    return [...names, ...responsive].map((name) => `"data-${name}"?: ${type};`).join(" ");
  }
}
