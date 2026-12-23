import { CssRuleRegular } from "./css-rule.strategy";
import { UtilityGenerator } from "./template";

export class RotateUtilityGenerator extends UtilityGenerator {
  config = { "0": "0", "90": "90", "180": "180", "270": "270" };

  css() {
    return this.responsive((prefix) =>
      Object.entries(this.config).map(
        ([key, value]) =>
          new CssRuleRegular(`[data-${prefix}rotate='${key}']`, { transform: `rotate(${value}deg)` }),
      ),
    );
  }

  toTypeScript() {
    return this.attributes(["rotate"], this.union(this.config));
  }
}
