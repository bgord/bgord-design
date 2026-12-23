import { CssRuleRegular } from "./css-rule.strategy";
import { UtilityGenerator } from "./template";

export class FlexWrapUtilityGenerator extends UtilityGenerator {
  config = { nowrap: "nowrap", wrap: "wrap", "wrap-reverse": "wrap-reverse", unset: "unset" };

  css() {
    return this.responsive((prefix) =>
      Object.entries(this.config).map(
        ([key, value]) => new CssRuleRegular(`[data-${prefix}wrap='${key}']`, { "flex-wrap": value }),
      ),
    );
  }

  toTypeScript() {
    return this.attributes(["wrap"], this.union(this.config));
  }
}
