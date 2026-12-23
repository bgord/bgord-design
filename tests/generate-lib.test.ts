import { describe, expect, jest, spyOn, test } from "bun:test";
import { GenerateLib } from "../src/generate-lib";
import * as TokensGenerators from "../src/tokens";

const BackdropsTokenGenerator = new TokensGenerators.BackdropsTokenGenerator();
const FocusRingTokenGenerator = new TokensGenerators.FocusRingTokenGenerator();

const tokens = [BackdropsTokenGenerator, FocusRingTokenGenerator];

describe("GenerateLib", () => {
  test("process", async () => {
    using bunWrite = spyOn(Bun, "write").mockImplementation(jest.fn());

    await GenerateLib.process(tokens);

    expect(bunWrite.mock.calls[0]?.[0]).toEqual("dist/lib.ts");
    expect(bunWrite.mock.calls[0]?.[1]).toEqualIgnoringWhitespace(`
      export const BackdropsTokens = {
        "backdrop-none": "none",
        "backdrop-weak": "rgba(0 0 0 / 0.35)",
        "backdrop-medium": "rgba(0 0 0 / 0.6)",
        "backdrop-strong": "rgba(0 0 0 / 0.75)",
        "backdrop-stronger": "rgba(0 0 0 / 0.85)"
      } as const;

      export type BackdropsTokenType = keyof typeof BackdropsTokens;

      export const FocusRingTokens = {
        "focus-ring-brand": "var(--color-brand-500)",
        "focus-ring-neutral": "var(--color-neutral-300)",
        "focus-ring-danger": "var(--color-danger-200)"
      } as const;

      export type FocusRingTokenType = keyof typeof FocusRingTokens;
    `);
  });
});
