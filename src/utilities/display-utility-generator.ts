import { CssRuleRegular } from "./css-rule.strategy";
import { UtilityGenerator } from "./template";

export class DisplayUtilityGenerator extends UtilityGenerator {
  config = { flex: "flex", block: "block", "inline-block": "inline-block", none: "none" };

  css() {
    return this.responsive((prefix) =>
      Object.entries(this.config).flatMap(([key, value]) => {
        const selector = `[data-${prefix}disp='${key}']`;
        const rule = new CssRuleRegular(selector, { display: value });

        if (key !== "flex") return [rule];
        return [new CssRuleRegular(selector, { display: value, "flex-wrap": "wrap" }), rule];
      }),
    );
  }

  toTypeScript() {
    return this.attributes(["disp"], this.union(this.config));
  }
}
