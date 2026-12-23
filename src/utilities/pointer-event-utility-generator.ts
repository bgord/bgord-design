import { CssRuleRegular } from "./css-rule.strategy";
import { UtilityGenerator } from "./template";

export class PointerEventUtilityGenerator extends UtilityGenerator {
  config = { none: "none", auto: "auto" };

  css() {
    return this.responsive((prefix) =>
      Object.entries(this.config).map(
        ([key, value]) =>
          new CssRuleRegular(`[data-${prefix}pointer-events='${key}']`, { "pointer-events": value }),
      ),
    );
  }

  toTypeScript() {
    return this.attributes(["pointer-events"], this.union(this.config));
  }
}
