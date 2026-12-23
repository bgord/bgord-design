export type TokenConfigType = Record<string, string>;

export abstract class TokenGenerator {
  abstract base: TokenConfigType;

  constructor(
    readonly name: string,
    readonly overrides: TokenConfigType,
  ) {}

  getConfig() {
    return { ...this.base, ...this.overrides };
  }

  getTokens(): string {
    return Object.entries(this.getConfig())
      .map(([name, value]) => `--${name}: ${value};\n`)
      .join("");
  }

  toTypeScript(): string {
    const config = this.getConfig();
    const token = `${this.name}Tokens`;

    return [
      `export const ${token} = ${JSON.stringify(config, null, 2)} as const;`,
      `export type ${this.name}TokenType = keyof typeof ${token};`,
    ].join("\n");
  }
}
