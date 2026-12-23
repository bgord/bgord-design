import { BreakpointRegistry } from "../src/breakpoint-registry";
import { GenerateCSS } from "../src/generate-css";
import { GenerateLib } from "../src/generate-lib";
import { GenerateTypes } from "../src/generate-types";
import { StateRegistry } from "../src/state-registry";
import * as TokenGenerators from "../src/tokens";
import * as UtilityGenerators from "../src/utilities";

void (async function main() {
  const breakpointRegistry = new BreakpointRegistry({ md: "768" });

  const AlphaTokenGenerator = new TokenGenerators.AlphaTokenGenerator();
  const BackdropsTokenGenerator = new TokenGenerators.BackdropsTokenGenerator();
  const BorderWidthTokenGenerator = new TokenGenerators.BorderWidthTokenGenerator();
  const BorderStyleTokenGenerator = new TokenGenerators.BorderStyleTokenGenerator();
  const BrandTokenGenerator = new TokenGenerators.BrandTokenGenerator();
  const BreakpointTokenGenerator = new TokenGenerators.BreakpointTokenGenerator(breakpointRegistry);
  const DangerTokenGenerator = new TokenGenerators.DangerTokenGenerator();
  const FontFamilyTokenGenerator = new TokenGenerators.FontFamilyTokenGenerator();
  const FontSizeTokenGenerator = new TokenGenerators.FontSizeTokenGenerator();
  const FontWeightTokenGenerator = new TokenGenerators.FontWeightTokenGenerator();
  const GrayscaleTokenGenerator = new TokenGenerators.GrayscaleTokenGenerator();
  const LetterSpacingTokenGenerator = new TokenGenerators.LetterSpacingTokenGenerator();
  const LineHeightTokenGenerator = new TokenGenerators.LineHeightTokenGenerator();
  const OpacityTokenGenerator = new TokenGenerators.OpacityTokenGenerator();
  const PositiveTokenGenerator = new TokenGenerators.PositiveTokenGenerator();
  const RadiusTokenGenerator = new TokenGenerators.RadiusTokenGenerator();
  const ShadowTokenGenerator = new TokenGenerators.ShadowTokenGenerator();
  const SpacingTokenGenerator = new TokenGenerators.SpacingTokenGenerator();
  const WarningTokenGenerator = new TokenGenerators.WarningTokenGenerator();
  const ZIndexTokenGenerator = new TokenGenerators.ZIndexTokenGenerator();
  const SizeTokenGenerator = new TokenGenerators.SizeTokenGenerator();
  const MotionTokenGenerator = new TokenGenerators.MotionTokenGenerator();
  const FocusRingTokenGenerator = new TokenGenerators.FocusRingTokenGenerator();

  const tokens = [
    AlphaTokenGenerator,
    BackdropsTokenGenerator,
    BorderWidthTokenGenerator,
    BorderStyleTokenGenerator,
    BrandTokenGenerator,
    BreakpointTokenGenerator,
    DangerTokenGenerator,
    FontFamilyTokenGenerator,
    FontSizeTokenGenerator,
    FontWeightTokenGenerator,
    GrayscaleTokenGenerator,
    LetterSpacingTokenGenerator,
    LineHeightTokenGenerator,
    OpacityTokenGenerator,
    PositiveTokenGenerator,
    RadiusTokenGenerator,
    ShadowTokenGenerator,
    SizeTokenGenerator,
    SpacingTokenGenerator,
    WarningTokenGenerator,
    ZIndexTokenGenerator,
    MotionTokenGenerator,
    FocusRingTokenGenerator,
  ];

  const hoverFocus = new StateRegistry({ hover: true, focus: true });
  const hoverFocusActive = new StateRegistry({ hover: true, focus: true, active: true });

  /* Order matters: generic utilities go first, so the specific ones can override them. */
  const generators = [
    new UtilityGenerators.StackUtilityGenerator(breakpointRegistry),
    new UtilityGenerators.DisplayUtilityGenerator(breakpointRegistry),
    new UtilityGenerators.FlexDirectionUtilityGenerator(breakpointRegistry),
    new UtilityGenerators.FlexWrapUtilityGenerator(breakpointRegistry),
    new UtilityGenerators.AxisPlacementUtilityGenerator(breakpointRegistry),
    new UtilityGenerators.SelfPlacementUtilityGenerator(breakpointRegistry),
    new UtilityGenerators.GapUtilityGenerator(breakpointRegistry, SpacingTokenGenerator),
    new UtilityGenerators.FlexGrowUtilityGenerator(breakpointRegistry),
    new UtilityGenerators.FlexShrinkUtilityGenerator(breakpointRegistry),
    new UtilityGenerators.FlexBasisUtilityGenerator(breakpointRegistry),

    new UtilityGenerators.PositionUtilityGenerator(breakpointRegistry),
    new UtilityGenerators.PositionersUtilityGenerator(breakpointRegistry, SpacingTokenGenerator),

    new UtilityGenerators.SizeUtilityGenerator(breakpointRegistry, SizeTokenGenerator),
    new UtilityGenerators.HeightUtilityGenerator(breakpointRegistry),
    new UtilityGenerators.WidthUtilityGenerator(breakpointRegistry),
    new UtilityGenerators.MinHeightUtilityGenerator(breakpointRegistry),
    new UtilityGenerators.MinWidthUtilityGenerator(breakpointRegistry),
    new UtilityGenerators.MaxHeightUtilityGenerator(breakpointRegistry, BreakpointTokenGenerator),
    new UtilityGenerators.MaxWidthUtilityGenerator(breakpointRegistry, BreakpointTokenGenerator),

    new UtilityGenerators.MarginUtilityGenerator(breakpointRegistry, SpacingTokenGenerator),
    new UtilityGenerators.PaddingUtilityGenerator(breakpointRegistry, SpacingTokenGenerator),

    new UtilityGenerators.FontFamilyUtilityGenerator(breakpointRegistry, FontFamilyTokenGenerator),
    new UtilityGenerators.FontColorUtilityGenerator(
      breakpointRegistry,
      hoverFocus,
      GrayscaleTokenGenerator,
      BrandTokenGenerator,
      PositiveTokenGenerator,
      DangerTokenGenerator,
      WarningTokenGenerator,
    ),
    new UtilityGenerators.FontSizeUtilityGenerator(breakpointRegistry, FontSizeTokenGenerator),
    new UtilityGenerators.FontWeightUtilityGenerator(breakpointRegistry, FontWeightTokenGenerator),
    new UtilityGenerators.LetterSpacingUtilityGenerator(breakpointRegistry, LetterSpacingTokenGenerator),
    new UtilityGenerators.LineHeightUtilityGenerator(breakpointRegistry, LineHeightTokenGenerator),

    new UtilityGenerators.BackgroundUtilityGenerator(
      breakpointRegistry,
      hoverFocus,
      GrayscaleTokenGenerator,
      BrandTokenGenerator,
      PositiveTokenGenerator,
      DangerTokenGenerator,
      WarningTokenGenerator,
      AlphaTokenGenerator,
    ),
    new UtilityGenerators.BackdropUtilityGenerator(breakpointRegistry, BackdropsTokenGenerator),

    new UtilityGenerators.BorderColorUtilityGenerator(
      breakpointRegistry,
      hoverFocus,
      GrayscaleTokenGenerator,
      BrandTokenGenerator,
      PositiveTokenGenerator,
      DangerTokenGenerator,
      WarningTokenGenerator,
      AlphaTokenGenerator,
    ),
    new UtilityGenerators.BorderWidthUtilityGenerator(breakpointRegistry, BorderWidthTokenGenerator),
    new UtilityGenerators.BorderStyleUtilityGenerator(breakpointRegistry, BorderStyleTokenGenerator),
    new UtilityGenerators.RadiusUtilityGenerator(breakpointRegistry, RadiusTokenGenerator),

    new UtilityGenerators.CursorUtilityGenerator(breakpointRegistry, hoverFocus),
    new UtilityGenerators.PointerEventUtilityGenerator(breakpointRegistry),
    new UtilityGenerators.ObjectFitUtilityGenerator(breakpointRegistry),
    new UtilityGenerators.ObjectPositionUtilityGenerator(breakpointRegistry),
    new UtilityGenerators.OpacityUtilityGenerator(
      breakpointRegistry,
      hoverFocusActive,
      OpacityTokenGenerator,
    ),
    new UtilityGenerators.FocusRingUtilityGenerator(breakpointRegistry, FocusRingTokenGenerator),
    new UtilityGenerators.FocusRingOffsetUtilityGenerator(breakpointRegistry),
    new UtilityGenerators.ZIndexUtilityGenerator(breakpointRegistry, ZIndexTokenGenerator),
    new UtilityGenerators.ShadowUtilityGenerator(breakpointRegistry, hoverFocusActive, ShadowTokenGenerator),
    new UtilityGenerators.RotateUtilityGenerator(breakpointRegistry),
    new UtilityGenerators.OverflowUtilityGenerator(breakpointRegistry),
    new UtilityGenerators.TransformUtilityGenerator(breakpointRegistry),
  ];

  await GenerateCSS.process(tokens, generators);
  await GenerateLib.process(tokens);
  await GenerateTypes.process(generators);
})();
