import { CssRuleRegular } from "./css-rule.strategy";
import { UtilityGenerator } from "./template";

export class FlexShrinkUtilityGenerator extends UtilityGenerator {
  config = { "0": "0", unset: "unset" };

  css() {
    return this.responsive((prefix) =>
      Object.entries(this.config).map(
        ([key, value]) => new CssRuleRegular(`[data-${prefix}shrink='${key}']`, { "flex-shrink": value }),
      ),
    );
  }

  toTypeScript() {
    return this.attributes(["shrink"], this.union(this.config));
  }
}
