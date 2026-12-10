import React, { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';
import SplashScreen from './src/screens/SplashScreen';
import { loadAppearance } from './src/utils/settingsStorage';

const SPLASH_DURATION_MS = 4000;

type Appearance = {
  theme: 'light' | 'dark';
  fontSize: string;
  compactCards: boolean;
  showDailyTip: boolean;
};

const normalizeFontSize = (value: string) => {
  const legacySizes: Record<string, number> = {
    small: 90,
    default: 100,
    large: 120,
  };
  const size = legacySizes[value] ?? Number(value);
  return Number.isInteger(size) && size >= 80 && size <= 160 && size % 5 === 0
    ? size
    : 100;
};

export default function App() {
  const [appearance, setAppearance] = useState<Appearance>({
    theme: 'light',
    fontSize: '100',
    compactCards: false,
    showDailyTip: true,
  });
  const [appearanceLoaded, setAppearanceLoaded] = useState(false);
  const [splashElapsed, setSplashElapsed] = useState(false);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => setSplashElapsed(true), SPLASH_DURATION_MS);

    loadAppearance()
      .then((savedAppearance: Appearance) => {
        if (!active) {
          return;
        }
        setAppearance({
          theme: savedAppearance.theme === 'dark' ? 'dark' : 'light',
          fontSize: String(normalizeFontSize(savedAppearance.fontSize)),
          compactCards: savedAppearance.compactCards === true,
          showDailyTip: savedAppearance.showDailyTip !== false,
        });
      })
      .catch((error: unknown) => {
        if (active) {
          console.warn('Could not load appearance preferences.', error);
          Alert.alert(
            'Settings unavailable',
            'MotivaNest will use the default appearance for this session.',
          );
        }
      })
      .finally(() => {
        if (active) {
          setAppearanceLoaded(true);
        }
      });

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, []);

  if (!appearanceLoaded || !splashElapsed) {
    return <SplashScreen />;
  }

  return <AppNavigator initialAppearance={appearance} />;
}
