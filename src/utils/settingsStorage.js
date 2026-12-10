import { NativeModules } from 'react-native';

const getNativeSettings = () => {
  const nativeSettings = NativeModules.MotivaNestNative;
  if (
    !nativeSettings ||
    typeof nativeSettings.loadAppearance !== 'function' ||
    typeof nativeSettings.saveAppearance !== 'function'
  ) {
    throw new Error('Native appearance storage is not available.');
  }
  return nativeSettings;
};

export const loadAppearance = () => getNativeSettings().loadAppearance();

export const saveAppearance = (theme, fontSize, compactCards, showDailyTip) =>
  getNativeSettings().saveAppearance(
    theme,
    fontSize,
    compactCards,
    showDailyTip,
  );
