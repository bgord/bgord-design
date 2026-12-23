import { CssRuleRegular } from "./css-rule.strategy";
import { UtilityGenerator } from "./template";

export class StackUtilityGenerator extends UtilityGenerator {
  config = {
    x: { display: "flex", "flex-direction": "row", "align-items": "center" },
    y: { display: "flex", "flex-direction": "column" },
  };

  css() {
    return this.responsive((prefix) =>
      Object.entries(this.config).map(
        ([key, attributes]) => new CssRuleRegular(`[data-${prefix}stack='${key}']`, attributes),
      ),
    );
  }

  toTypeScript() {
    return this.attributes(["stack"], this.union(this.config));
  }
}
