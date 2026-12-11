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

type BookTheme = {
  surface: string;
  surfaceRaised: string;
  text: string;
  accent: string;
  highlight: string;
};

const paperBook = {
  surface: colors.surface,
  surfaceRaised: colors.surfaceRaised,
  text: colors.onSurface,
};

// DESIGN.md covers Atomic Habits, Psychology of Money and user-added books.
// The Phone and Subtle Art pairings come from plan.md section 2.
export const bookThemes = {
  atomicHabits: { ...paperBook, accent: colors.slateBlue, highlight: colors.paleSlate },
  psychologyOfMoney: {
    surface: colors.obsidian,
    surfaceRaised: colors.obsidianSurface,
    text: colors.softWhite,
    accent: colors.labMint,
    highlight: colors.mutedGold,
  },
  breakUpWithYourPhone: { ...paperBook, accent: colors.forestGreen, highlight: colors.mutedSage },
  subtleArt: { ...paperBook, accent: colors.terracotta, highlight: colors.dustyRose },
  userAdded: { ...paperBook, accent: colors.darkOlive, highlight: colors.mutedSage },
} satisfies Record<string, BookTheme>;
