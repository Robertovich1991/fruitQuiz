# Aviator Quiz App

A React Native quiz application focused on aircraft knowledge. Test your knowledge about different types of aircraft, their purposes, and aviation history.

## Features

- 11 aircraft-related quiz questions
- Multiple choice answers with visual options
- Progress tracking
- Score calculation
- Beautiful UI with aircraft-themed design
- No external tracking dependencies

## Aircraft Types Covered

- Passenger aircraft
- Biplanes
- Fighter jets
- Aerobatic aircraft
- Seaplanes
- Trainer aircraft
- Search and rescue aircraft
- Civilian observation aircraft
- Strategic bombers
- Anti-submarine aircraft

## Getting Started

### Prerequisites

- Node.js (>=18)
- React Native CLI
- Android Studio (for Android development)
- Xcode (for iOS development)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. For iOS, install pods:
   ```bash
   cd ios && pod install && cd ..
   ```

### Running the App

#### Android
```bash
npm run android
# or
yarn android
```

#### iOS
```bash
npm run ios
# or
yarn ios
```

## Project Structure

```
src/
├── assets/
│   └── images/          # Aircraft images (using fruit placeholders)
├── constants/
│   ├── questions.ts     # Quiz questions and answers
│   ├── achievements.ts  # Achievement system
│   └── gameSystem.ts    # Game mechanics
├── contexts/
│   ├── gameProgressProvider.tsx
│   └── themeProvider.tsx
└── navigtion/
    ├── main.tsx
    ├── gameScreen.tsx
    ├── mainScreen.tsx
    ├── settingsScreen.tsx
    ├── statsScreen.tsx
    └── webViewScreen.tsx
```

## Quiz Questions

The app includes 11 carefully crafted questions about aircraft, covering:

1. Long-distance passenger aircraft
2. Biplane characteristics
3. Combat aircraft
4. World War I aircraft
5. Aerobatic aircraft
6. Seaplanes
7. Trainer aircraft
8. Search and rescue operations
9. Civilian observation
10. Strategic bombers
11. Anti-submarine warfare

## Development

This app is built with:
- React Native 0.80.1
- TypeScript
- React Navigation
- AsyncStorage for data persistence

## License

This project is for educational purposes.
