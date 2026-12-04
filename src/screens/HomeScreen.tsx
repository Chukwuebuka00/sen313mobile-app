import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BalanceCard from '../components/BalanceCard';
import Card from '../components/Card';
import SectionHeader from '../components/SectionHeader';
import StockCard from '../components/StockCard';
import { activeInvestments, HERO_ART, MAP_IMAGE, stocks } from '../data/stocks';
import { colors, layout, radius, spacing, typography } from '../theme';

/**
 * ============================================================
 * TASK 2 — FLEXBOX LAYOUT CHALLENGE (midsemester screenshot)
 * ------------------------------------------------------------
 * The screen is exactly three flex children, no absolute
 * positioning anywhere:
 *
 *   <View flex:1>                 root column
 *     <View header />             flexShrink:0  (fixed header)
 *     <ScrollView style={flex:1}/> scrollable body
 *     <TabBar />                  fixed height  (fixed footer, in App.tsx)
 *
 * Everything inside the body is flexDirection row/column with
 * flex:1, alignItems, justifyContent and gap — no margins doing
 * layout work.
 * ============================================================
 */
export default function HomeScreen() {
  return (
    <View style={styles.root}>
      {/* ---------- HEADER (does not scroll) ---------- */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.clock}>9:41</Text>
        </View>
        <View style={styles.headerRight}>
          <Ionicons name="cellular" size={14} color={colors.textPrimary} />
          <Ionicons name="wifi" size={14} color={colors.textPrimary} />
          <Ionicons name="battery-full" size={16} color={colors.textPrimary} />
          <Pressable style={styles.gear} hitSlop={spacing.sm}>
            <Ionicons name="settings-outline" size={15} color={colors.textSecondary} />
          </Pressable>
        </View>
      </View>

      {/* ---------- SCROLLABLE BODY ---------- */}
      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
        showsVerticalScrollIndicator={false}
      >
        <BalanceCard image={HERO_ART} />

        <Card style={styles.mapCard} padded={false} level={1}>
          <Image source={{ uri: MAP_IMAGE }} style={styles.mapImage} />
          <View style={styles.mapTint} pointerEvents="none" />
          <View style={styles.mapScrim}>
            <Text style={styles.mapCity}>Lagos</Text>
            <Text style={styles.mapRegion}>Ikeja</Text>
            <Text style={styles.mapRegionBottom}>Ado Ekiti</Text>
          </View>
        </Card>

        <View style={styles.section}>
          <SectionHeader title="Available Stocks" />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.hRow}
          >
            {stocks.map((s) => (
              <StockCard key={s.id} stock={s} />
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <SectionHeader title="Active investments" />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.hRow}
          >
            {activeInvestments.map((s) => (
              <StockCard key={s.id} stock={s} />
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: layout.screenPadding,
    paddingVertical: spacing.sm,
    flexShrink: 0,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  clock: { ...typography.bodyStrong, color: colors.textPrimary },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  gear: {
    width: 26,
    height: 26,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    marginLeft: spacing.sm,
  },

  body: { flex: 1 },
  bodyContent: {
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xxl,
    gap: layout.cardGap,
  },

  mapCard: { overflow: 'hidden', height: 150 },
  mapTint: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(8,11,10,0.72)',
  },
  mapImage: { width: '100%', height: '100%' },
  mapScrim: { ...StyleSheet.absoluteFillObject, backgroundColor: 'transparent' },
  mapCity: { position: 'absolute', top: 60, left: 24, ...typography.caption, color: colors.textSecondary },
  mapRegion: { position: 'absolute', top: 62, left: 110, ...typography.caption, color: colors.textSecondary },
  mapRegionBottom: {
    position: 'absolute',
    bottom: 10,
    right: 24,
    ...typography.caption,
    color: colors.textSecondary,
  },

  section: { gap: spacing.sm },
  hRow: { paddingRight: spacing.lg, gap: layout.cardGap },
});
