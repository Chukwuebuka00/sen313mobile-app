import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, typography } from '../theme';

/**
 * TASK 4 - refactored component #3: was padding: 24 / borderRadius: 20 /
 * fontSize: 28 / colour hex values inline, now all tokens.
 */
export default function BalanceCard({
  amount = '$4,251.56',
  change = '5.04%',
  image,
}: {
  amount?: string;
  change?: string;
  image?: string;
}) {
  return (
    <View style={styles.card}>
      <View style={styles.left}>
        <View style={styles.badge}>
          <Ionicons name="trending-up" size={11} color={colors.accent} />
          <Text style={styles.badgeText}>{change + ' aggregated increase'}</Text>
        </View>
        <Text style={styles.label}>Total investment</Text>
        <Text style={styles.amount}>{amount}</Text>
      </View>

      {image ? (
        <Image source={{ uri: image }} style={styles.art} />
      ) : (
        <View style={styles.artFallback} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.primarySoft,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  left: { flex: 1, gap: spacing.xs },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    alignSelf: 'flex-start',
    backgroundColor: colors.accentSoft,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
  },
  badgeText: { ...typography.micro, color: colors.accent },
  label: { ...typography.caption, color: colors.textSecondary },
  amount: { ...typography.h1, color: colors.textPrimary },
  art: {
    width: 64,
    height: 64,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceAlt,
  },
  artFallback: {
    width: 64,
    height: 64,
    borderRadius: radius.md,
    backgroundColor: colors.accentSoft,
  },
});
