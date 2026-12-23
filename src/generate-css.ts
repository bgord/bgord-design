import type { TokenGenerator } from "./tokens/template";
import type { UtilityGenerator } from "./utilities/template";

const COMPONENTS = [
  "src/ui/button.css",
  "src/ui/field.css",
  "src/ui/input.css",
  "src/ui/textarea.css",
  "src/ui/select.css",
  "src/ui/prose.css",
  "src/ui/visually-hidden.css",
  "src/ui/card.css",
  "src/ui/badge.css",
  "src/ui/link.css",
  "src/ui/checkbox.css",
  "src/ui/range.css",
  "src/ui/progress-bar.css",
];

const EFFECTS = [
  "src/animations/grow-fade-in.css",
  "src/animations/shrink-fade-out.css",
  "src/interactions/grow.css",
  "src/interactions/rotate-into-focus.css",
  "src/interactions/subtle-scale.css",
];

export class GenerateCSS {
  static async process(tokens: ReadonlyArray<TokenGenerator>, utilities: ReadonlyArray<UtilityGenerator>) {
    const output = [
      '@import "../src/normalize.css" layer(reset);',
      `:root {\n${tokens.map((token) => token.getTokens()).join("")}}`,
      /* defaults.css declares its own `@layer defaults` block. */
      await GenerateCSS.read(["src/defaults.css"]),
      `@layer components {\n${await GenerateCSS.read(COMPONENTS)}}`,
      `@layer utilities {\n${await GenerateCSS.read(EFFECTS)}${utilities.map((utility) => utility.css()).join("")}}`,
    ];

    await Bun.write("dist/main.css", output.join("\n\n"));
  }

  private static async read(paths: ReadonlyArray<string>): Promise<string> {
    const files = await Promise.all(paths.map((path) => Bun.file(path).text()));

    return files.join("");
  }
}
