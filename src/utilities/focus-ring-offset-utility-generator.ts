import { CssRuleRegular } from "./css-rule.strategy";
import { UtilityGenerator } from "./template";

export class FocusRingOffsetUtilityGenerator extends UtilityGenerator {
  config = { inset: "calc(-1 * var(--border-width-thin))", none: "0" };

  css() {
    return this.responsive((prefix) =>
      Object.entries(this.config).map(
        ([key, value]) =>
          new CssRuleRegular(`[data-${prefix}focus-ring-offset='${key}']:focus-visible`, {
            "outline-offset": value,
          }),
      ),
    );
  }

  toTypeScript() {
    return this.attributes(["focus-ring-offset"], this.union(this.config));
  }
}
