import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { colors, elevation, radius, spacing } from '../theme';

/**
 * TASK 3 - PLATFORM STYLING.
 *
 * One component, one elevation token, two platform branches (see theme.ts).
 * iOS: shadowColor / shadowOffset / shadowOpacity / shadowRadius (a soft,
 *      blurred CALayer shadow).
 * Android: elevation only + a hairline border, because Android ignores every
 *      shadow* prop and its shadow has no blur control.
 *
 * BEFORE (what was here) was a single hardcoded style for both platforms:
 *   shadowColor: '#000', shadowOffset: { width: 0, height: 6 },
 *   shadowOpacity: 0.35, shadowRadius: 12, elevation: 4
 * On Android that left a hard grey halo and the radius/opacity were silently
 * dropped; on iOS the elevation key did nothing. Screenshot both simulators to
 * see the difference: PlatformScreen.tsx renders levels 1, 2 and 3.
 */
type Props = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  level?: 1 | 2 | 3;
  padded?: boolean;
};

/** numeric level -> semantic elevation token name */
const ELEVATION_BY_LEVEL = {
  1: elevation.card,
  2: elevation.floating,
  3: elevation.modal,
} as const;

export default function Card({ children, style, level = 1, padded = true }: Props) {
  return (
    <View
      style={[
        styles.base,
        ELEVATION_BY_LEVEL[level].style,
        padded && styles.padded,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    overflow: 'visible',
  },
  padded: { padding: spacing.lg },
});
