import { CssRuleRegular } from "./css-rule.strategy";
import { UtilityGenerator } from "./template";

export class ObjectFitUtilityGenerator extends UtilityGenerator {
  config = {
    contain: "contain",
    cover: "cover",
    fill: "fill",
    "scale-down": "scale-down",
    none: "none",
  };

  css() {
    return this.responsive((prefix) =>
      Object.entries(this.config).map(
        ([key, value]) => new CssRuleRegular(`[data-${prefix}object-fit='${key}']`, { "object-fit": value }),
      ),
    );
  }

  toTypeScript() {
    return this.attributes(["object-fit"], this.union(this.config));
  }
}
