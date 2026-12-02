export const TITLE_FONT_STEPS = [18, 20, 22, 24, 26, 28, 30, 32, 36, 40, 44, 48] as const;

export type TitleFontStep = (typeof TITLE_FONT_STEPS)[number];

export const DEFAULT_TITLE_FONT_SIZE: TitleFontStep = 28;

export function normalizeTitleFontSize(value?: number): TitleFontStep {
  const num = Number(value);
  if (!Number.isFinite(num) || num <= 0) return DEFAULT_TITLE_FONT_SIZE;

  let closest: TitleFontStep = DEFAULT_TITLE_FONT_SIZE;
  let minDiff = Infinity;
  for (const step of TITLE_FONT_STEPS) {
    const diff = Math.abs(step - num);
    if (diff < minDiff) {
      minDiff = diff;
      closest = step;
    }
  }
  return closest;
}

const HERO_CLASS_MAP: Record<TitleFontStep, string> = {
  18: "text-[18px] leading-snug",
  20: "text-[20px] leading-snug",
  22: "text-[22px] leading-tight",
  24: "text-[24px] leading-tight",
  26: "text-[26px] leading-tight",
  28: "text-[28px] leading-tight",
  30: "text-[30px] leading-tight",
  32: "text-[32px] leading-tight",
  36: "text-[36px] leading-tight",
  40: "text-[40px] leading-[1.15]",
  44: "text-[44px] leading-[1.12]",
  48: "text-[48px] leading-[1.1]",
};

const COMPACT_CLASS_MAP: Record<TitleFontStep, string> = {
  18: "text-[12px] leading-tight",
  20: "text-[12px] leading-tight",
  22: "text-[13px] leading-tight",
  24: "text-[13px] leading-tight",
  26: "text-[14px] leading-tight",
  28: "text-[14px] leading-tight",
  30: "text-[15px] leading-tight",
  32: "text-[15px] leading-tight",
  36: "text-[16px] leading-tight",
  40: "text-[17px] leading-tight",
  44: "text-[18px] leading-tight",
  48: "text-[19px] leading-tight",
};

const CARD_CLASS_MAP: Record<TitleFontStep, string> = {
  18: "text-[14px] leading-snug",
  20: "text-[14px] leading-snug",
  22: "text-[15px] leading-snug",
  24: "text-[15px] leading-snug",
  26: "text-[16px] leading-snug",
  28: "text-[16px] leading-snug",
  30: "text-[17px] leading-snug",
  32: "text-[18px] leading-snug",
  36: "text-[19px] leading-snug",
  40: "text-[20px] leading-snug",
  44: "text-[21px] leading-snug",
  48: "text-[22px] leading-snug",
};

export function getTitleFontClass(
  value?: number,
  variant: "hero" | "compact" | "card" = "hero"
): string {
  const step = normalizeTitleFontSize(value);
  if (variant === "compact") return COMPACT_CLASS_MAP[step];
  if (variant === "card") return CARD_CLASS_MAP[step];
  return HERO_CLASS_MAP[step];
}
