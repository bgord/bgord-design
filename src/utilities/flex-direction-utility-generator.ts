import { CssRuleRegular } from "./css-rule.strategy";
import { UtilityGenerator } from "./template";

export class FlexDirectionUtilityGenerator extends UtilityGenerator {
  config = {
    row: "row",
    "row-reverse": "row-reverse",
    column: "column",
    "column-reverse": "column-reverse",
  };

  css() {
    return this.responsive((prefix) =>
      Object.entries(this.config).map(
        ([key, value]) => new CssRuleRegular(`[data-${prefix}dir='${key}']`, { "flex-direction": value }),
      ),
    );
  }

  toTypeScript() {
    return this.attributes(["dir"], this.union(this.config));
  }
}
