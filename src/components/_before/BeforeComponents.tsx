/**
 * TASK 4 — EVIDENCE: the three "existing styled components" BEFORE the refactor.
 * Every value that is now a token used to be hardcoded here.
 * These files are kept only for the report/screenshots — the app
 * imports the refactored versions from ../Card, ../StockCard, ../BalanceCard.
 */
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

/* ---------- BEFORE #1: Card ---------- */
export function CardBefore({ children }: { children: React.ReactNode }) {
  return <View style={styles.cardBefore}>{children}</View>;
}

/* ---------- BEFORE #2: StockCard ---------- */
export function StockCardBefore({ name, rating, meta, image }: any) {
  return (
    <View style={styles.stockBefore}>
      <Image source={{ uri: image }} style={{ width: '100%', height: 96 }} />
      <Text style={{ color: '#fff', fontWeight: '600', fontSize: 14, padding: 12 }}>
        {name}
      </Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12 }}>
        <Ionicons name="leaf" size={11} color="#3FBF8F" />
        <Text style={{ color: 'rgba(255,255,255,0.6)', marginLeft: 4, fontSize: 12 }}>
          {rating}
        </Text>
      </View>
      <Text style={{ color: 'rgba(255,255,255,0.6)', padding: 12, paddingTop: 4, fontSize: 12 }}>
        {meta}
      </Text>
    </View>
  );
}

/* ---------- BEFORE #3: BalanceCard ---------- */
export function BalanceCardBefore() {
  return (
    <View style={styles.balanceBefore}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Ionicons name="trending-up" size={10} color="#3FBF8F" />
        <Text style={{ color: '#3FBF8F', fontSize: 10, marginLeft: 4 }}>
          5.04% aggregated increase
        </Text>
      </View>
      <Text style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, marginTop: 8 }}>
        Total investment
      </Text>
      <Text style={{ color: '#fff', fontSize: 22, fontWeight: '700' }}>$4,251.56</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  cardBefore: {
    backgroundColor: '#101413',
    borderRadius: 20,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 4, // <-- problem: applied on iOS too via the same style object
  },
  stockBefore: {
    width: 168,
    marginRight: 12,
    backgroundColor: '#101413',
    borderRadius: 20,
    overflow: 'hidden',
  },
  balanceBefore: {
    backgroundColor: '#132A22',
    borderRadius: 26,
    padding: 20,
  },
});
