import { CssRuleRegular } from "./css-rule.strategy";
import { UtilityGenerator } from "./template";

export class TransformUtilityGenerator extends UtilityGenerator {
  config = {
    uppercase: { "text-transform": "uppercase" },
    lowercase: { "text-transform": "lowercase" },
    capitalize: { "text-transform": "capitalize" },
    "upper-first": { "text-transform": "uppercase" },
    truncate: { overflow: "hidden", "white-space": "nowrap", "text-overflow": "ellipsis" },
    center: { "text-align": "center" },
    nowrap: { "white-space": "nowrap" },
    "pre-line": { "white-space": "pre-line" },
    none: { "text-transform": "none" },
    "line-clamp": {
      display: "-webkit-box",
      "-webkit-box-orient": "vertical",
      "-webkit-line-clamp": "var(--lines, 2)",
      overflow: "hidden",
      "white-space": "normal",
    },
    "font-variant-numeric": { "font-variant-numeric": "tabular-nums" },
  };

  css() {
    return this.responsive((prefix) =>
      Object.entries(this.config).map(([key, attributes]) => {
        const pseudo = key === "upper-first" ? ":first-letter" : "";

        return new CssRuleRegular(`[data-${prefix}transform~='${key}']${pseudo}`, attributes);
      }),
    );
  }

  toTypeScript() {
    return this.attributes(["transform"], this.union(this.config));
  }
}
