import { createContext, useContext } from 'react';
import { palettes } from '../constants/colors';

export const AppSettingsContext = createContext({
  theme: 'light',
  fontSize: 100,
  fontScale: 1,
  compactCards: false,
  showDailyTip: true,
  colors: palettes.light,
});

export const useAppSettings = () => useContext(AppSettingsContext);
