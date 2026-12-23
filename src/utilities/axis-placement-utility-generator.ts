import { CssRuleRegular } from "./css-rule.strategy";
import { UtilityGenerator } from "./template";

export class AxisPlacementUtilityGenerator extends UtilityGenerator {
  config = {
    start: "flex-start",
    end: "flex-end",
    around: "space-around",
    evenly: "space-evenly",
    between: "space-between",
    center: "center",
  };

  crossConfig = {
    start: "flex-start",
    end: "flex-end",
    center: "center",
    baseline: "baseline",
    stretch: "stretch",
  };

  css() {
    return this.responsive((prefix) => [
      ...Object.entries(this.config).map(
        ([key, value]) => new CssRuleRegular(`[data-${prefix}main='${key}']`, { "justify-content": value }),
      ),
      ...Object.entries(this.crossConfig).map(
        ([key, value]) => new CssRuleRegular(`[data-${prefix}cross='${key}']`, { "align-items": value }),
      ),
    ]);
  }

  toTypeScript() {
    const main = this.union(this.config);
    const cross = this.union(this.crossConfig);

    return ["", ...this.breakpointRegistry.entries.map(([name]) => `${name}-`)]
      .flatMap((prefix) => [`"data-${prefix}main"?: ${main};`, `"data-${prefix}cross"?: ${cross};`])
      .join(" ");
  }
}
