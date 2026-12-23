import { CssRuleRegular } from "./css-rule.strategy";
import { UtilityGenerator } from "./template";

export class PositionUtilityGenerator extends UtilityGenerator {
  config = {
    static: "static",
    relative: "relative",
    absolute: "absolute",
    fixed: "fixed",
    sticky: "sticky",
    unset: "unset",
  };

  css() {
    return this.responsive((prefix) =>
      Object.entries(this.config).map(
        ([key, value]) => new CssRuleRegular(`[data-${prefix}position='${key}']`, { position: value }),
      ),
    );
  }

  toTypeScript() {
    return this.attributes(["position"], this.union(this.config));
  }
}
