export class BreakpointRegistry {
  constructor(readonly breakpoints: Record<string, string>) {}

  get entries() {
    return Object.entries(this.breakpoints);
  }
}
