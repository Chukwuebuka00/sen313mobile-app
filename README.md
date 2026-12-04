# SEN313 — Mobile Application Mid-Semester Assignment

NAME: EZEH CHUKWUEBUKA GEORGE · MATRIC: 24/2211 · SOFTWARE ENGINEERING · GROUP C
COURSE CODE: SEN313

One Expo + TypeScript React Native project covering all four tasks. Every task is a screen in the app.

## Run it

```bash
npm install
npx expo start      # press i for iOS simulator, a for Android emulator, or scan with Expo Go
```

Bottom tabs: **Home** and **Energy** = Task 2 layout, **Perf** = Task 1, **Card** = Task 3.
Task 4 (theme) lives in `src/theme.ts` and is consumed by every component.

## Task 1 — ScrollView vs FlatList (1,000 items)

`src/screens/PerfScreen.tsx` builds one 1,000-item dataset and renders it through either container, switchable at runtime.

- ScrollView mounts all 1,000 rows on first render.
- FlatList virtualises: `initialNumToRender=10`, `maxToRenderPerBatch=10`, `windowSize=7`,
  `removeClippedSubviews`, memoised row, fixed 64 px `getItemLayout`.
- The panel shows **rows mounted** and a live **scroll FPS** read-out.
- Measure with the RN Performance Monitor: Cmd+D (iOS simulator) or Cmd+M (Android emulator) → Perf Monitor, then fling the list.

## Task 2 — Flexbox layout (midsemester design)

Fixed header, scrollable body, fixed footer — flexbox only, no absolute positioning.

- `src/screens/HomeScreen.tsx` — header row (flexShrink:0) + `ScrollView flex:1` body.
- `src/screens/EnergyScreen.tsx` — second frame.
- `src/components/TabBar.tsx` — fixed-height footer, last flex child of the root column.

## Task 3 — Platform shadow / elevation

`src/theme.ts` → `elevation` tokens branch on `Platform.select`:
iOS gets `shadowColor/Offset/Opacity/Radius` (soft halo, no border), Android gets `elevation` 3/6/9 plus a
hairline border so the card stays visible on a dark surface. `src/components/Card.tsx` consumes the tokens;
`src/screens/PlatformScreen.tsx` shows levels 1–3 and names the running platform.

## Task 4 — Design tokens

`src/theme.ts` holds colour, spacing (4 pt grid), radius, typography, elevation and layout constants and
exports `theme`. Refactored consumers: `BalanceCard`, `StockCard`, `TabBar`. Pre-refactor code is kept in
`src/components/_before/BeforeComponents.tsx`.

## Structure

```
App.tsx                     tab host (header/body/footer flex layout)
src/theme.ts                design tokens (Task 4 + Task 3)
src/components/             BalanceCard, StockCard, MapCard, Card, SectionHeader, TabBar
src/screens/                HomeScreen, EnergyScreen (Task 2), PerfScreen (Task 1), PlatformScreen (Task 3)
src/data/stocks.ts          mock data
```
