import type { TokenConfigType } from "../tokens/template";
import type { CssRuleStrategy } from "./css-rule.strategy";

export abstract class UtilityGenerator {
  abstract config: TokenConfigType;
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  abstract css(): string;

  abstract toTypeScript(): string;

  protected rules(rules: ReadonlyArray<CssRuleStrategy>): string {
    return rules.map((rule) => rule.get()).join("\n");
  }

  protected attributes(names: ReadonlyArray<string>, type: string): string {
    return names.map((name) => `"data-${name}"?: ${type};`).join(" ");
  }
}
