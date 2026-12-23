import { CssRuleRegular } from "./css-rule.strategy";
import { UtilityGenerator } from "./template";

export class WidthUtilityGenerator extends UtilityGenerator {
  config = { "100%": "100%", auto: "auto", unset: "unset" };

  css() {
    return this.responsive((prefix) =>
      Object.entries(this.config).map(
        ([key, value]) => new CssRuleRegular(`[data-${prefix}width='${key}']`, { width: value }),
      ),
    );
  }

  toTypeScript() {
    return this.attributes(["width"], this.union(this.config));
  }
}
