# MotivaNest

MotivaNest is an offline React Native app for daily motivation and life tips.
It includes Home, Categories, About Us, Rate Us, and Privacy Policy screens,
reachable from the bottom navigation bar.

## App screens

- **Home:** Shows a daily quote, a separate random quote, a daily life tip, and
  shortcuts into featured categories.
- **Categories:** Includes Success, Study, Fitness, Business, and Confidence.
- **Rate Us:** A local 1–5 star rating held in memory for the current session.
- **About Us:** Explains the app's purpose and offline-first design.
- **Privacy:** Includes the built-in privacy policy and a note about the
  informational nature of the content.

## Project structure

- `App.tsx` is the single app entry component.
- `src/navigation/AppNavigator.js` connects the five screens and bottom tabs.
- `src/screens/` contains the screen components.
- `src/components/` contains shared UI pieces.
- `src/data/` and `src/utils/` hold bundled content and quote selection helpers.

## Run the app

Use Node.js 22.11 or newer as specified in `package.json`, then install
dependencies:

```sh
npm install
npm start
```

In another terminal, launch a configured Android emulator with:

```sh
npm run android
```

The iOS target can be run on macOS with Xcode using `npm run ios`.

## Privacy

Quotes, categories, and tips are bundled with the app. MotivaNest makes no
network requests, requests no device permissions, and has no advertising,
analytics, tracking, or external service SDKs. A rating is kept in memory only
for the current app session and is discarded when the app closes. The in-app
Privacy Policy screen contains the full user-facing summary.
