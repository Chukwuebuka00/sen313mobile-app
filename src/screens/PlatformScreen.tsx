import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import Card from '../components/Card';
import { colors, radius, spacing, typography } from '../theme';

/**
 * TASK 3 — visual proof screen.
 * Three cards, elevation level 1 / 2 / 3. Run the same file on an iOS
 * simulator and an Android emulator and screenshot both: iOS shows a soft
 * blurred halo, Android shows a tighter, harder shadow + hairline border.
 */
export default function PlatformScreen() {
  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={styles.title}>Platform styling</Text>
        <Text style={styles.sub}>
          Running on {Platform.OS}
          {Platform.OS === 'ios'
            ? ' · soft CALayer shadow (shadowColor / offset / opacity / radius)'
            : Platform.OS === 'android'
              ? ' · elevation + hairline border'
              : ' · web preview (no native shadow engine)'}
        </Text>
      </View>

      {[1, 2, 3].map((level) => (
        <Card key={level} level={level as 1 | 2 | 3} style={styles.card}>
          <Text style={styles.cardTitle}>Elevation level {level}</Text>
          <Text style={styles.cardBody}>
            {Platform.OS === 'ios'
              ? 'Soft blurred shadow rendered by CALayer (shadowRadius controls blur).'
              : 'Hard-edged elevation shadow from the Android renderer; a hairline border keeps the edge readable.'}
          </Text>
        </Card>
      ))}

      <View style={styles.note}>
        <Text style={styles.noteText}>
          Same component, same tokens — only the Platform.select branch differs.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg, padding: spacing.lg, gap: spacing.lg },
  header: { gap: spacing.xxs },
  title: { ...typography.h2, color: colors.textPrimary },
  sub: { ...typography.caption, color: colors.textSecondary },
  card: { gap: spacing.xs },
  cardTitle: { ...typography.bodyStrong, color: colors.textPrimary },
  cardBody: { ...typography.caption, color: colors.textSecondary },
  note: {
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.accentSoft,
  },
  noteText: { ...typography.caption, color: colors.accent },
});
