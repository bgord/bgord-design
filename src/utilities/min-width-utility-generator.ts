import { CssRuleRegular } from "./css-rule.strategy";
import { UtilityGenerator } from "./template";

export class MinWidthUtilityGenerator extends UtilityGenerator {
  config = { "0": "0", unset: "unset" };

  css() {
    return this.responsive((prefix) =>
      Object.entries(this.config).map(
        ([key, value]) => new CssRuleRegular(`[data-${prefix}minw='${key}']`, { "min-width": value }),
      ),
    );
  }

  toTypeScript() {
    return this.attributes(["minw"], this.union(this.config));
  }
}
