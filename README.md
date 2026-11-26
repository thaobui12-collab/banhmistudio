# Tiếng Việt Studio

A playful, self-paced Vietnamese-learning app for complete beginners, built with Expo, React Native, TypeScript, Expo Router, NativeWind, and Zustand.

## Get started

```sh
npm install
npx expo start
```

Use the Expo Go app to scan the QR code, or run `npm run ios` / `npm run android` with the respective native toolchain. `npm run typecheck` runs TypeScript checks.

## What's here

- **Home**: four self-paced learning units, persisted completion checkmarks, progress, streak badge, and quick links.
- **Tone studio**: six tone contour diagrams, Vietnamese text-to-speech playback, and a Northern/Southern pronunciation note.
- **Draw**: touch-based accent tracing canvas with undo, clear, check, and haptic feedback.
- **Lessons**: four modern scenarios with dialogue playback, grammar notes, word-bank sentence practice, and completion tracking.

Progress is stored locally with AsyncStorage. Speech playback uses the Vietnamese voice available on the learner's device; this scaffold does not include recorded native-speaker samples. Stroke checking currently confirms that a stroke was made rather than performing geometric accuracy scoring.

## Styling note

NativeWind is configured with Tailwind CSS 3.4, which is the compatible pairing for NativeWind 4. Tailwind CSS v4 support depends on the NativeWind release and its Expo setup; the current scaffold prioritizes an installable Expo SDK 52 configuration.
