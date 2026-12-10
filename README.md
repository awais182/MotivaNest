# MotivaNest

MotivaNest is an offline React Native app for daily motivation and life tips.
It includes Home, Categories, About Us, Rate Us, and Privacy Policy screens,
reachable from the bottom navigation bar.

## App screens

- **Home:** Shows a daily quote, a separate random quote, a daily life tip, and
  shortcuts to search, saved quotes, and featured categories.
- **Explore:** Lists Success, Study, Fitness, Business, and Confidence. Each
  category opens its own page with 100 quotes.
- **Content:** Includes 500 bundled motivational quotes (100 per category) and
  100 short life tips.
- **Copy quotes:** Copies a quote to the device clipboard using the native
  Android or iOS clipboard API, without adding a clipboard package.
- **Settings:** Changes light/dark theme, adjusts text size from 80% to 160%,
  switches quote cards between compact and comfortable spacing, and shows or
  hides the daily life tip. Choices are saved in native on-device preferences.
- **Splash:** Shows “Daily motivation & tips” with shuffled, individual letter
  animations for four seconds before opening Home.
- **Search:** Searches bundled quotes and life tips locally on the device.
- **Saved quotes:** Keeps favorites in memory until the app closes.
- **Rate Us:** Shows a message matched to the selected 1–5 star rating. The
  rating is kept in memory only for the current session and is not submitted.
- **About Us:** Explains the app's purpose and the included features.
- **Privacy:** Includes the full in-app policy and explains temporary session
  data, offline search, permissions, and third-party services.
- **Android back:** Returns through screens previously opened in the app; at
  Home, Android performs its normal back/exit behavior.
- **Splash screen:** Uses native Android and iOS launch screens without a
  splash-screen library.

## Project structure

- `App.tsx` is the single app entry component.
- `src/navigation/AppNavigator.js` connects the five screens and bottom tabs.
- `src/screens/` contains the screen components.
- `src/components/` contains shared UI pieces.
- `src/data/` and `src/utils/` hold bundled content and quote selection helpers.
- Native clipboard bridges live in the Android and iOS app projects.

## Run the app

Use Node.js 22.13 or newer as specified in `package.json`, then install
dependencies:

```sh
npm install
```

For development, start Metro in one terminal and launch the debug app in
another:

```sh
npm start
```

```sh
npm run android
```

The debug app requires Metro and may need a local-network permission on newer
Android versions to reach the development server. That permission is only for
debug builds. The standalone release app includes its bundle and runs without
Metro or runtime permissions:

```sh
npm run android:release
```

Or install the release APK at
`android/app/build/outputs/apk/release/app-release.apk`.

The iOS target can be run on macOS with Xcode using `npm run ios`.

## Privacy

Quotes, categories, and tips are bundled with the app. Search runs against
that bundled content on-device. Favorites and ratings stay in memory only for
the current app session and are discarded when the app closes. Theme, text
size, quote-card spacing, and daily-tip display preferences are stored only in
the device's app preferences. MotivaNest
makes no network requests, requests no device permissions, and has no
advertising, analytics, tracking, or external service SDKs. The in-app Privacy
Policy screen contains the full user-facing summary.
