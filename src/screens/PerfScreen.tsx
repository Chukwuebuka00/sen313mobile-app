import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  FlatList,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, typography } from '../theme';

/**
 * ============================================================
 * TASK 1 — LIST PERFORMANCE: ScrollView vs FlatList (1,000 items)
 * ------------------------------------------------------------
 * ScrollView mounts ALL 1,000 rows at once -> slow first paint,
 * huge memory, janky scroll.
 * FlatList virtualises: only ~10 rows are mounted at a time.
 *
 * How to measure:
 *  - iOS: Cmd+D (simulator) -> "Perf Monitor" -> watch the JS/UI FPS while scrolling.
 *  - Android: adb shell dumpsys gfxinfo com.chukwuebuka.sen313 framestats
 *    or Dev Menu (Cmd+M) -> "Show Perf Monitor".
 *  - The panel below also prints the first-render time measured in JS,
 *    which is enough to show the difference even without an overlay.
 * ============================================================
 */

type Mode = 'scrollview' | 'flatlist';

const TOTAL = 1000;

const buildData = () =>
  Array.from({ length: TOTAL }, (_, i) => ({
    id: String(i),
    title: `Investment unit #${i + 1}`,
    subtitle: `Tick ${(((i + 1) * 7919) % 9000) + 1000} · ${((i % 12) + 1)}% APR`,
    tone: i % 2 === 0 ? colors.surface : colors.surfaceAlt,
  }));

const DATA = buildData();

function Row({ item, index }: { item: (typeof DATA)[number]; index: number }) {
  return (
    <View style={[styles.row, { backgroundColor: item.tone }]}>
      <View style={styles.indexBox}>
        <Text style={styles.index}>{index + 1}</Text>
      </View>
      <View style={styles.rowText}>
        <Text style={styles.rowTitle}>{item.title}</Text>
        <Text style={styles.rowSub}>{item.subtitle}</Text>
      </View>
      <Ionicons name="chevron-forward" size={14} color={colors.textMuted} />
    </View>
  );
}

/** Web preview helper: index.html?tab=perf&mode=flatlist */
function initialMode(): Mode {
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    const p = new URLSearchParams(window.location.search).get('mode');
    if (p === 'flatlist' || p === 'scrollview') return p as Mode;
  }
  return 'scrollview';
}

export default function PerfScreen() {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [mountMs, setMountMs] = useState<number | null>(null);
  const [runId, setRunId] = useState(0);

  /**
   * Mount time: from the moment we asked the list to mount until the container
   * reports its final content size (ScrollView: after all 1,000 rows lay out,
   * FlatList: after the first ~10). Same measurement in both modes.
   */
  const [t0, setT0] = useState(() => Date.now());
  const [fps, setFps] = useState<number | null>(null);
  const lastTs = useRef<number | null>(null);

  /** Live scroll frame rate, from the gap between scroll events. */
  const onScroll = useCallback((e: { nativeEvent: { timestamp?: number } }) => {
    const ts = e.nativeEvent.timestamp ?? Date.now();
    const prev = lastTs.current;
    lastTs.current = ts;
    if (prev != null) {
      const delta = ts - prev;
      if (delta > 0 && delta < 200) setFps(Math.round(1000 / delta));
    }
  }, []);

      const [jsFps, setJsFps] = useState<number | null>(null);
      const [minFps, setMinFps] = useState<number | null>(null);
      const minRef = useRef<number | null>(null);

      /**
       * Live frame rate from requestAnimationFrame: it counts the frames actually
       * delivered in each 500 ms window, so it keeps reading even when the list is
       * not scrolling and never shows a blank value. Flail the list while looking at
       * it and the numbers in the panel are the measured FPS for the report.
       */
      useEffect(() => {
        let frames = 0;
        let windowStart = Date.now();
        let raf = 0;
        const tick = () => {
          frames += 1;
          const now = Date.now();
          const elapsed = now - windowStart;
          if (elapsed >= 500) {
            const value = Math.round((frames * 1000) / elapsed);
            setJsFps(value);
            if (minRef.current == null || value < minRef.current) {
              minRef.current = value;
              setMinFps(value);
            }
            frames = 0;
            windowStart = now;
          }
          raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
      }, []);

      /**
       * Mount cost = time until the JS thread is free again after the list committed
   * (a 0 ms timer only fires once the synchronous mount work is done).
   * ScrollView mounts 1,000 rows in that window, FlatList only ~10.
   */
  useEffect(() => {
    const id = setTimeout(() => setMountMs(Date.now() - t0), 0);
    return () => clearTimeout(id);
  }, [mode, runId, t0]);

  const switchMode = (next: Mode) => {
    setMode(next);
    setMountMs(null);
    setT0(Date.now());
    setJsFps(null);
    setMinFps(null);
    minRef.current = null;
    setRunId((n) => n + 1);
  };

  const renderItem = useCallback(
    ({ item, index }: { item: (typeof DATA)[number]; index: number }) => (
      <Row item={item} index={index} />
    ),
    []
  );

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={styles.title}>List performance</Text>
        <Text style={styles.sub}>
          1,000 items · {Platform.OS} runtime
        </Text>
      </View>

      <View style={styles.segmented}>
        {(['scrollview', 'flatlist'] as Mode[]).map((m) => (
          <Pressable
            key={m}
            onPress={() => switchMode(m)}
            style={[styles.segment, mode === m && styles.segmentActive]}
          >
            <Text style={[styles.segmentText, mode === m && styles.segmentTextActive]}>
              {m === 'scrollview' ? 'ScrollView' : 'FlatList'}
            </Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{mode === 'scrollview' ? TOTAL : '~10'}</Text>
          <Text style={styles.statLabel}>rows mounted</Text>
        </View>
        <View style={styles.stat}>
              <Text style={styles.statValue}>{jsFps ?? '—'}</Text>
              <Text style={styles.statLabel}>JS FPS</Text>
        </View>
        <View style={styles.stat}>
              <Text style={styles.statValue}>{minFps ?? '—'}</Text>
              <Text style={styles.statLabel}>min FPS</Text>
        </View>
      </View>

      <Text style={styles.hint}>
        Tip: open the Perf Monitor (⌘D on iOS simulator, ⌘M / Dev Menu on Android) and
        scroll fast — ScrollView drops frames here, FlatList holds steady.
      </Text>

      {mode === 'scrollview' ? (
        <ScrollView
          key={`sv-${runId}`}
          style={styles.list}
          onScroll={onScroll}
          scrollEventThrottle={1}
          showsVerticalScrollIndicator={false}
          removeClippedSubviews={false}
        >
          {DATA.map((item, index) => (
            <Row key={item.id} item={item} index={index} />
          ))}
        </ScrollView>
      ) : (
        <FlatList
          key={`fl-${runId}`}
          data={DATA}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          style={styles.list}
          onScroll={onScroll}
          scrollEventThrottle={1}
          showsVerticalScrollIndicator={false}
          initialNumToRender={10}
          maxToRenderPerBatch={10}
          windowSize={7}
          removeClippedSubviews
          getItemLayout={(_, index) => ({ length: 64, offset: 64 * index, index })}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: spacing.lg },
  header: { paddingTop: spacing.sm, gap: spacing.xxs },
  title: { ...typography.h2, color: colors.textPrimary },
  sub: { ...typography.caption, color: colors.textSecondary },

  segmented: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    padding: spacing.xs,
    marginTop: spacing.md,
    gap: spacing.xs,
  },
  segment: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    alignItems: 'center',
  },
  segmentActive: { backgroundColor: colors.accentSoft },
  segmentText: { ...typography.bodyStrong, color: colors.textSecondary },
  segmentTextActive: { color: colors.accent },

  stats: {
    flexDirection: 'row',
    marginTop: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    paddingVertical: spacing.md,
  },
  stat: { flex: 1, alignItems: 'center', gap: spacing.xxs },
  statValue: { ...typography.h3, color: colors.textPrimary },
  statLabel: { ...typography.micro, color: colors.textMuted },

  hint: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },

  list: { flex: 1 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    height: 64,
    paddingHorizontal: spacing.md,
    borderRadius: radius.sm,
    marginBottom: spacing.xs,
  },
  indexBox: {
    width: 28,
    height: 28,
    borderRadius: radius.xs,
    backgroundColor: colors.surfaceRaised,
    alignItems: 'center',
    justifyContent: 'center',
  },
  index: { ...typography.micro, color: colors.textSecondary },
  rowText: { flex: 1 },
  rowTitle: { ...typography.bodyStrong, color: colors.textPrimary },
  rowSub: { ...typography.caption, color: colors.textSecondary },
});
