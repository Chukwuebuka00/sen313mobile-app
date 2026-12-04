import React from 'react';
import { ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, typography } from '../theme';

// Bundled so the screen looks the same offline / on device.
const HERO = require('../../assets/energy-hero.jpg');

/** Second midsemester frame — again pure flex: header row, flexible image, fixed footer. */
export default function EnergyScreen() {
  return (
    <View style={styles.root}>
      <ImageBackground source={HERO} style={styles.hero} resizeMode="cover">
        <View style={styles.scrim} />
        <View style={styles.top}>
          <Pressable style={styles.back}>
            <Ionicons name="chevron-back" size={18} color={colors.textPrimary} />
          </Pressable>
          <View style={styles.scrollTrack}>
            <View style={styles.scrollThumb} />
          </View>
        </View>
        <View style={styles.bottom}>
          <Text style={styles.headline}>Creating energy hurricanes in the environment.</Text>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg, padding: spacing.sm },
  hero: { flex: 1, borderRadius: radius.lg, overflow: 'hidden', justifyContent: 'space-between' },
  scrim: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.28)' },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: spacing.lg,
  },
  back: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollTrack: {
    width: 3,
    height: 220,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
  },
  scrollThumb: { width: 3, height: 60, borderRadius: radius.pill, backgroundColor: '#fff' },
  bottom: { padding: spacing.xl, paddingBottom: spacing.xxl },
  headline: {
    ...typography.display,
    color: colors.textPrimary,
    letterSpacing: -0.5,
  },
});
