import { CssRuleRegular } from "./css-rule.strategy";
import { UtilityGenerator } from "./template";

export class HeightUtilityGenerator extends UtilityGenerator {
  config = { "100%": "100%", auto: "auto", unset: "unset" };

  css() {
    return this.responsive((prefix) =>
      Object.entries(this.config).map(
        ([key, value]) => new CssRuleRegular(`[data-${prefix}height='${key}']`, { height: value }),
      ),
    );
  }

  toTypeScript() {
    return this.attributes(["height"], this.union(this.config));
  }
}
