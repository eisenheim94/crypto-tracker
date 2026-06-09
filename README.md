# Crypto Tracker

A small React Native app for tracking cryptocurrency prices. It has two screens: a searchable list of the top 20 coins by market cap, and a details screen with extended information and a favorite toggle that is saved locally.

Prices come from the public CoinGecko API (no API key required).

## Stack & architecture

- Expo (managed) + TypeScript
- React Navigation — native stack
- TanStack Query — server state: fetching, caching, loading/error handling, pull-to-refresh
- Redux Toolkit + redux-persist (AsyncStorage) — favorites, persisted between launches
- expo-image — cached coin icons for smooth scrolling

The project is split into layers so that UI, business logic and networking stay separate:

```
src/
  api/          CoinGecko client and typed endpoints
  store/        Redux slice for favorites (with persistence)
  hooks/        data / view-model hooks — queries, search, favorites (no UI)
  navigation/   stack navigator and route types
  screens/      CoinList, CoinDetails
  components/   presentational components (list item, search bar, state views)
  theme/        color and spacing tokens
  utils/        formatting helpers
```

Screens stay thin and only consume hooks. Server state (TanStack Query) and client state (Redux favorites) are kept clearly separated.

CoinGecko endpoints used:
- `GET /coins/markets` — the list
- `GET /coins/{id}` — details (description and market data)

## Features

- Top 20 coins with icon, name, ticker, USD price and 24h change (green when up, red when down)
- Local search by name or ticker
- Pull-to-refresh
- Favorited coins are pinned to the top of the list and marked with a star
- Details screen with market cap, 24h high/low and description
- Add / remove favorite, saved to local storage and kept after the app is restarted
- Error and empty states — losing connection shows a retry instead of crashing

## Running the app

```bash
npm install
npx expo start
```

Then open the project in the iOS Simulator or Android emulator, or scan the QR code with the Expo Go app on a device.
