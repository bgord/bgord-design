import type { UtilityGenerator } from "./utilities/template";

export class GenerateTypes {
  static async process(utilities: ReadonlyArray<UtilityGenerator>) {
    const interactions = ["grow", "rotate-into-focus", "subtle-scale"]
      .map((interaction) => `"${interaction}"`)
      .join(" | ");

    const animations = ["grow-fade-in", "shrink-fade-out"].map((animation) => `"${animation}"`).join(" | ");

    const types = `
      export * from "./lib";

      export {};

      import "react";
      declare module "react" { interface HTMLAttributes<T> {
        ${utilities.map((utility) => utility.toTypeScript()).join("")}
        "data-animation"?: ${animations};
        "data-interaction"?: ${interactions};
      }}
    `;

    await Bun.write("dist/index.d.ts", types);
  }
}
