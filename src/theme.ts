import { Platform, TextStyle, ViewStyle } from 'react-native';

/**
 * ============================================================
 * TASK 4 — DESIGN TOKEN SYSTEM
 * ------------------------------------------------------------
 * Single source of truth for colour, spacing, radius, type and
 * elevation. Nothing in /components or /screens is allowed to
 * hardcode a hex value, a px padding or a font size any more.
 * Every value below is a token; components consume tokens only.
 * ============================================================
 */

/* ---------- 1. COLOUR TOKENS ---------- */
export const colors = {
  // base surfaces
  bg: '#080B0A',
  surface: '#101413',
  surfaceAlt: '#161B19',
  surfaceRaised: '#1C2320',

  // brand / accent
  primary: '#0E3B2E',
  primarySoft: '#132A22',
  accent: '#3FBF8F',
  accentSoft: 'rgba(63, 191, 143, 0.16)',
  gold: '#E9C46A',

  // text
  textPrimary: '#FFFFFF',
  textSecondary: 'rgba(255,255,255,0.62)',
  textMuted: 'rgba(255,255,255,0.38)',
  textOnAccent: '#04120D',

  // lines & overlays
  border: 'rgba(255,255,255,0.08)',
  borderStrong: 'rgba(255,255,255,0.16)',
  overlay: 'rgba(0,0,0,0.55)',
  scrim: 'rgba(8,11,10,0.92)',

  // semantic
  success: '#3FBF8F',
  danger: '#FF6B6B',
} as const;

/* ---------- 2. SPACING SCALE (4pt grid) ---------- */
export const spacing = {
  none: 0,
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 48,
} as const;

/* ---------- 3. RADIUS SCALE ---------- */
export const radius = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 20,
  xl: 26,
  pill: 999,
} as const;

/* ---------- 4. TYPOGRAPHY TOKENS ---------- */
export const fontFamily = {
  regular: Platform.select({ ios: 'System', android: 'sans-serif', default: 'System' }),
  medium: Platform.select({ ios: 'System', android: 'sans-serif-medium', default: 'System' }),
  bold: Platform.select({ ios: 'System', android: 'sans-serif', default: 'System' }),
} as const;

const type = (size: number, weight: TextStyle['fontWeight'], lineHeight: number): TextStyle => ({
  fontSize: size,
  fontWeight: weight,
  lineHeight,
});

export const typography = {
  display: type(40, '700', 46),
  h1: type(28, '700', 34),
  h2: type(22, '700', 28),
  h3: type(17, '700', 22),
  body: type(14, '400', 20),
  bodyStrong: type(14, '600', 20),
  caption: type(12, '400', 16),
  micro: type(10, '500', 13),
} as const;

/* ---------- 5. ELEVATION / SHADOW TOKENS ---------- */
/**
 * Task 3 lives here: one token object, two platform branches.
 * iOS gets a real soft shadow (shadowColor / Offset / Opacity / Radius).
 * Android only understands `elevation`, and its shadow is hard-edged and
 * tinted by the background, so we use a lower elevation and add a hairline
 * border to keep the card visible on dark surfaces.
 */
type ElevationToken = {
  level: 1 | 2 | 3;
  style: ViewStyle;
};

const iosShadow = (
  level: 1 | 2 | 3
): ViewStyle => {
  const map = {
    1: { y: 2, opacity: 0.18, radius: 6 },
    2: { y: 6, opacity: 0.28, radius: 14 },
    3: { y: 12, opacity: 0.36, radius: 24 },
  } as const;
  const s = map[level];
  return {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: s.y },
    shadowOpacity: s.opacity,
    shadowRadius: s.radius,
  };
};

const androidElevation = (level: 1 | 2 | 3): ViewStyle => ({
  elevation: level * 3, // 3 / 6 / 9 — Android's own shadow, no blur control
});

export const elevation = {
  card: {
    level: 1,
    style: Platform.select<ViewStyle>({
      ios: { ...iosShadow(1), borderWidth: 0 },
      android: { ...androidElevation(1), borderWidth: 1, borderColor: colors.border },
      default: {},
    }) as ViewStyle,
  } satisfies ElevationToken,

  floating: {
    level: 2,
    style: Platform.select<ViewStyle>({
      ios: { ...iosShadow(2), borderWidth: 0 },
      android: { ...androidElevation(2), borderWidth: 1, borderColor: colors.border },
      default: {},
    }) as ViewStyle,
  } satisfies ElevationToken,

  modal: {
    level: 3,
    style: Platform.select<ViewStyle>({
      ios: { ...iosShadow(3), borderWidth: 0 },
      android: { ...androidElevation(3), borderWidth: 1, borderColor: colors.border },
      default: {},
    }) as ViewStyle,
  } satisfies ElevationToken,
} as const;

/* ---------- 6. LAYOUT CONSTANTS ---------- */
export const layout = {
  headerHeight: 56,
  tabBarHeight: 64,
  screenPadding: spacing.lg,
  cardGap: spacing.md,
  stockCardWidth: 168,
} as const;

/* ---------- 7. THEME OBJECT (optional single import) ---------- */
export const theme = {
  colors,
  spacing,
  radius,
  typography,
  fontFamily,
  elevation,
  layout,
} as const;

export type Theme = typeof theme;
export default theme;
