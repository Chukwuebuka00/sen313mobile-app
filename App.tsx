import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import TabBar, { TabKey } from './src/components/TabBar';
import HomeScreen from './src/screens/HomeScreen';
import EnergyScreen from './src/screens/EnergyScreen';
import PerfScreen from './src/screens/PerfScreen';
import PlatformScreen from './src/screens/PlatformScreen';
import { colors } from './src/theme';

/**
 * Root layout is the Task 2 answer:
 *   column · flex:1
 *     ├─ screen content (flex:1, its own scrollable body)
 *     └─ TabBar  — fixed height footer, never scrolls
 */
const VALID_TABS: TabKey[] = ['home', 'energy', 'invest', 'feed', 'perf', 'platform'];

/** Lets the web build open a specific tab: index.html?tab=energy */
function initialTab(): TabKey {
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    const p = new URLSearchParams(window.location.search).get('tab') as TabKey | null;
    if (p && VALID_TABS.indexOf(p) !== -1) return p;
  }
  return 'home';
}

export default function App() {
  const [tab, setTab] = useState<TabKey>(initialTab);

  const render = () => {
    switch (tab) {
      case 'energy':
        return <EnergyScreen />;
      case 'perf':
        return <PerfScreen />;
      case 'platform':
        return <PlatformScreen />;
      case 'invest':
      case 'feed':
        return <HomeScreen />;
      case 'home':
      default:
        return <HomeScreen />;
    }
  };

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <View style={styles.content}>{render()}</View>
        <TabBar active={tab} onChange={setTab} />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  content: { flex: 1 },
});
