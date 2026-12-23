import { CssRuleRegular } from "./css-rule.strategy";
import { UtilityGenerator } from "./template";

export class OverflowUtilityGenerator extends UtilityGenerator {
  config = { auto: "auto", scroll: "scroll", hidden: "hidden" };

  css() {
    return this.responsive((prefix) =>
      Object.entries(this.config).map(
        ([key, value]) => new CssRuleRegular(`[data-${prefix}overflow='${key}']`, { overflow: value }),
      ),
    );
  }

  toTypeScript() {
    return this.attributes(["overflow"], this.union(this.config));
  }
}
