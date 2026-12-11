// LIVED design tokens. Every value comes from DESIGN.md.
// Screens should import from here and never hard-code a colour, font or size.

const palette = {
  ink: '#181816',
  warmPaper: '#F9F7F1',
  softWhite: '#FFFEFA',
  warmGrey: '#8A867C',
  warmGreyText: '#5E5C54',
  obsidian: '#0B1410',
  obsidianSurface: '#121E18',
  labMint: '#9EE6C2',
  forestGreen: '#2E4A36',
  mutedSage: '#DCE5D7',
  terracotta: '#B85D43',
  onTerracotta: '#060606',
  dustyRose: '#EEDAD3',
  mutedGold: '#C9A962',
  darkOlive: '#3D4528',
  slateBlue: '#34495E',
  paleSlate: '#DDE4EC',
} as const;

export const colors = {
  ...palette,
  primary: palette.ink,
  onPrimary: palette.softWhite,
  surface: palette.warmPaper,
  onSurface: palette.ink,
  surfaceRaised: palette.softWhite, // "surface-container-low" in DESIGN.md
  onSurfaceVariant: palette.warmGreyText,
  outline: palette.warmGrey,
  outlineVariant: '#DDD8CC', // hairline rules
  error: '#A62626',
  onError: '#FFFFFF',
} as const;

// These names must match the fonts loaded in src/app/_layout.tsx.
export const fonts = {
  display: 'CormorantGaramond_500Medium',
  displayItalic: 'CormorantGaramond_500Medium_Italic',
  reading: 'Newsreader_400Regular',
  readingItalic: 'Newsreader_400Regular_Italic',
  readingMedium: 'Newsreader_500Medium',
  ui: 'PTSans_400Regular',
  mono: 'PTMono_400Regular',
} as const;

export const typography = {
  displayLg: { fontFamily: fonts.display, fontSize: 52, lineHeight: 50, letterSpacing: -0.75 },
  displayLgMobile: { fontFamily: fonts.display, fontSize: 32, lineHeight: 34, letterSpacing: -0.5 },
  headlineLg: { fontFamily: fonts.display, fontSize: 40, lineHeight: 40, letterSpacing: -0.5 },
  headlineLgMobile: { fontFamily: fonts.display, fontSize: 32, lineHeight: 34, letterSpacing: -0.25 },
  headlineMd: { fontFamily: fonts.display, fontSize: 28, lineHeight: 32, letterSpacing: -0.25 },
  titleSm: { fontFamily: fonts.readingMedium, fontSize: 18, lineHeight: 24, letterSpacing: 0 },
  bodyLg: { fontFamily: fonts.reading, fontSize: 18, lineHeight: 28, letterSpacing: 0 },
  bodyMd: { fontFamily: fonts.ui, fontSize: 15, lineHeight: 22, letterSpacing: 0 },
  labelMd: { fontFamily: fonts.mono, fontSize: 12, lineHeight: 16, letterSpacing: 1.2 },
  labelSm: { fontFamily: fonts.mono, fontSize: 12, lineHeight: 16, letterSpacing: 0.9 },
  caption: { fontFamily: fonts.mono, fontSize: 12, lineHeight: 17, letterSpacing: 0.3 },
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  section: 40,
  pageMargin: 24,
  marginCol: 48, // left margin rail
} as const;

export const radius = { none: 0, sm: 4, default: 6, md: 8, full: 9999 } as const;

export const motion = {
  stateChange: { duration: 120 },
  surfaceEnter: { duration: 240, bezier: [0.2, 0, 0, 1] },
} as const;

// How one book colours the app. Every screen reads these through useTheme().
export type BookTheme = {
  dark: boolean;
  surface: string;
  raised: string;
  text: string;
  muted: string;
  rule: string;
  outline: string;
  accent: string; // fills: dots, bars, markers
  accentText: string; // small text in the accent, always readable
  tint: string; // highlights and tags
  onTint: string;
  button: string;
  onButton: string;
  tabActive: string;
  cover: string;
  onCover: string;
};

const paper = {
  dark: false,
  surface: colors.surface,
  raised: colors.surfaceRaised,
  text: colors.onSurface,
  muted: colors.onSurfaceVariant,
  rule: colors.outlineVariant,
  outline: colors.outline,
  onTint: colors.ink,
  button: colors.primary,
  onButton: colors.onPrimary,
  onCover: colors.softWhite,
};

const withAccent = (accent: string, tint: string): BookTheme => ({
  ...paper,
  accent,
  accentText: accent,
  tabActive: accent,
  cover: accent,
  tint,
});

// DESIGN.md covers the pairings; the keys are the book ids in content/.
export const bookThemes: Record<string, BookTheme> = {
  'atomic-habits': withAccent(colors.slateBlue, colors.paleSlate),
  'break-up-with-your-phone': withAccent(colors.forestGreen, colors.mutedSage),
  'subtle-art': {
    ...withAccent(colors.terracotta, colors.dustyRose),
    // Terracotta is too light for small text on paper, so text stays ink.
    accentText: colors.ink,
    tabActive: colors.ink,
    onCover: colors.onTerracotta,
  },
  // The one dark theme: the "Idea Laboratory" in DESIGN.md.
  'psychology-of-money': {
    dark: true,
    surface: colors.obsidian,
    raised: colors.obsidianSurface,
    text: colors.softWhite,
    muted: 'rgba(255, 254, 250, 0.72)',
    rule: 'rgba(158, 230, 194, 0.2)',
    outline: 'rgba(158, 230, 194, 0.45)',
    accent: colors.labMint,
    accentText: colors.labMint,
    tint: colors.forestGreen,
    onTint: colors.softWhite,
    button: colors.mutedGold,
    onButton: colors.ink,
    tabActive: colors.mutedGold,
    cover: colors.mutedGold,
    onCover: colors.ink,
  },
};

// Books the reader adds use the blue theme.
export const defaultTheme = bookThemes['atomic-habits'];
export const themeFor = (bookId?: string) => bookThemes[bookId ?? ''] ?? defaultTheme;

// The calm, dark SOS screen (design/stitch/s13_sos_psychology_of_money).
export const sosTheme: BookTheme = {
  dark: true,
  surface: colors.ink,
  raised: colors.ink,
  text: colors.softWhite,
  muted: 'rgba(255, 254, 250, 0.72)',
  rule: 'rgba(255, 254, 250, 0.2)',
  outline: 'rgba(255, 254, 250, 0.4)',
  accent: colors.mutedGold,
  accentText: colors.mutedGold,
  tint: 'rgba(201, 169, 98, 0.22)',
  onTint: colors.softWhite,
  button: colors.ink,
  onButton: colors.softWhite,
  tabActive: colors.mutedGold,
  cover: colors.mutedGold,
  onCover: colors.ink,
};
