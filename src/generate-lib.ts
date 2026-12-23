import type { TokenGenerator } from "./tokens/template";

export class GenerateLib {
  static async process(tokens: ReadonlyArray<TokenGenerator>) {
    await Bun.write("dist/lib.ts", tokens.map((token) => token.toTypeScript()).join(""));
  }
}
