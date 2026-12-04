import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, layout, spacing, typography } from '../theme';

export type TabKey = 'home' | 'energy' | 'invest' | 'feed' | 'perf' | 'platform';

const TABS: { key: TabKey; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { key: 'home', label: 'Home', icon: 'grid-outline' },
  { key: 'energy', label: 'Energy', icon: 'flash-outline' },
  { key: 'invest', label: 'Invest', icon: 'leaf-outline' },
  { key: 'perf', label: 'Perf', icon: 'speedometer-outline' },
  { key: 'platform', label: 'Card', icon: 'layers-outline' },
];

/**
 * TASK 2 — the "fixed footer". It is a normal flex child of the root View
 * with a fixed height, so it never scrolls with the body.
 */
export default function TabBar({
  active,
  onChange,
}: {
  active: TabKey;
  onChange: (k: TabKey) => void;
}) {
  return (
    <View style={styles.bar}>
      {TABS.map((t) => {
        const isActive = t.key === active;
        return (
          <Pressable key={t.key} style={styles.item} onPress={() => onChange(t.key)}>
            <Ionicons
              name={t.icon}
              size={22}
              color={isActive ? colors.textPrimary : colors.textMuted}
            />
            <Text style={[styles.label, isActive && styles.labelActive]}>{t.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: layout.tabBarHeight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: colors.bg,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    paddingHorizontal: spacing.sm,
  },
  item: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.xs },
  label: { ...typography.micro, color: colors.textMuted },
  labelActive: { color: colors.textPrimary },
});
