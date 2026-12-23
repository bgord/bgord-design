import { CssRuleRegular } from "./css-rule.strategy";
import { UtilityGenerator } from "./template";

export class DisplayUtilityGenerator extends UtilityGenerator {
  config = {
    flex: { display: "flex", "flex-wrap": "wrap" },
    block: { display: "block" },
    "inline-block": { display: "inline-block" },
    none: { display: "none" },
  };

  css() {
    return this.responsive((prefix) =>
      Object.entries(this.config).map(
        ([key, attributes]) => new CssRuleRegular(`[data-${prefix}disp='${key}']`, attributes),
      ),
    );
  }

  toTypeScript() {
    return this.attributes(["disp"], this.union(this.config));
  }
}
