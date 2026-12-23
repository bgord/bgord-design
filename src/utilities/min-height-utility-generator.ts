import { CssRuleRegular } from "./css-rule.strategy";
import { UtilityGenerator } from "./template";

export class MinHeightUtilityGenerator extends UtilityGenerator {
  config = { "0": "0", unset: "unset" };

  css() {
    return this.responsive((prefix) =>
      Object.entries(this.config).map(
        ([key, value]) => new CssRuleRegular(`[data-${prefix}minh='${key}']`, { "min-height": value }),
      ),
    );
  }

  toTypeScript() {
    return this.attributes(["minh"], this.union(this.config));
  }
}
