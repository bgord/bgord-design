import { CssRuleMedia, type CssRuleStrategy } from "./utilities/css-rule.strategy";

export class StateRegistry {
  registry: { hover?: string; focus?: string; active?: string } = {};

  constructor(states: { hover?: boolean; focus?: boolean; active?: boolean }) {
    if (states.hover) this.registry.hover = ":hover:not(:disabled)";
    if (states.focus) this.registry.focus = ":focus-visible";
    if (states.active) this.registry.active = ":active";
  }

  get entries() {
    return Object.entries(this.registry);
  }

  stateful(
    render: (prefix: string, pseudo: string) => ReadonlyArray<CssRuleStrategy>,
  ): ReadonlyArray<CssRuleStrategy> {
    const states = this.entries.flatMap(([state, pseudo]) => {
      const rules = render(`${state}-`, pseudo);

      return state === "hover" ? [new CssRuleMedia("(hover: hover)", rules)] : rules;
    });

    return [...render("", ""), ...states];
  }
}
