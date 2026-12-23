import { CssRuleRegular } from "./css-rule.strategy";
import { UtilityGenerator } from "./template";

export class FlexBasisUtilityGenerator extends UtilityGenerator {
  config = { "0": "0", unset: "unset" };

  css() {
    return this.responsive((prefix) =>
      Object.entries(this.config).map(
        ([key, value]) => new CssRuleRegular(`[data-${prefix}basis='${key}']`, { "flex-basis": value }),
      ),
    );
  }

  toTypeScript() {
    return this.attributes(["basis"], this.union(this.config));
  }
}
