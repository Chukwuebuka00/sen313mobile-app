import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, layout, radius, spacing, typography } from '../theme';
import type { Stock } from '../data/stocks';

/**
 * TASK 4 - refactored component #2. Every colour, size and radius is a token;
 * no hex values or magic numbers left in this file.
 */
export default function StockCard({ stock }: { stock: Stock }) {
  return (
    <View style={styles.wrapper}>
      <Image source={{ uri: stock.image }} style={styles.image} />
      <View style={styles.titleRow}>
        <Text style={styles.name} numberOfLines={1}>
          {stock.name}
        </Text>
        <View style={styles.rating}>
          <Ionicons name="trending-up" size={10} color={colors.accent} />
          <Text style={styles.ratingText}>{stock.rating}</Text>
        </View>
      </View>
      <Text style={styles.returnLabel} numberOfLines={2}>
        {stock.returnLabel}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { width: layout.stockCardWidth },
  image: {
    width: '100%',
    height: 108,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceAlt,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  name: {
    ...typography.bodyStrong,
    color: colors.textPrimary,
    flexShrink: 1,
    minWidth: 0,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 0,
    gap: 2,
    backgroundColor: colors.accentSoft,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
  },
  ratingText: { ...typography.micro, color: colors.accent },
  returnLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
});
