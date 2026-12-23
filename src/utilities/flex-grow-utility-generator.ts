import { CssRuleRegular } from "./css-rule.strategy";
import { UtilityGenerator } from "./template";

export class FlexGrowUtilityGenerator extends UtilityGenerator {
  config = { "1": "1", unset: "unset" };

  css() {
    return this.responsive((prefix) =>
      Object.entries(this.config).map(
        ([key, value]) => new CssRuleRegular(`[data-${prefix}grow='${key}']`, { "flex-grow": value }),
      ),
    );
  }

  toTypeScript() {
    return this.attributes(["grow"], this.union(this.config));
  }
}
