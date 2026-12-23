import { CssRuleRegular } from "./css-rule.strategy";
import { UtilityGenerator } from "./template";

export class ObjectPositionUtilityGenerator extends UtilityGenerator {
  config = {
    top: "top",
    bottom: "bottom",
    left: "left",
    right: "right",
    center: "center",
    "top-left": "top left",
    "top-right": "top right",
  };

  css() {
    return this.responsive((prefix) =>
      Object.entries(this.config).map(
        ([key, value]) =>
          new CssRuleRegular(`[data-${prefix}object-position='${key}']`, { "object-position": value }),
      ),
    );
  }

  toTypeScript() {
    return this.attributes(["object-position"], this.union(this.config));
  }
}
