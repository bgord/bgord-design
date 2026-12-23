import { CssRuleRegular } from "./css-rule.strategy";
import { UtilityGenerator } from "./template";

export class SelfPlacementUtilityGenerator extends UtilityGenerator {
  config = {
    auto: "auto",
    start: "flex-start",
    end: "flex-end",
    center: "center",
    stretch: "stretch",
    baseline: "baseline",
  };

  css() {
    return this.responsive((prefix) =>
      Object.entries(this.config).map(
        ([key, value]) => new CssRuleRegular(`[data-${prefix}self='${key}']`, { "align-self": value }),
      ),
    );
  }

  toTypeScript() {
    return this.attributes(["self"], this.union(this.config));
  }
}
