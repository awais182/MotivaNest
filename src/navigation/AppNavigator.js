import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Alert,
  AppState,
  BackHandler,
  Platform,
  StatusBar,
  StyleSheet,
} from 'react-native';
import AboutScreen from '../screens/AboutScreen';
import CategoriesScreen from '../screens/CategoriesScreen';
import CategoryQuotesScreen from '../screens/CategoryQuotesScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import HomeScreen from '../screens/HomeScreen';
import PrivacyScreen from '../screens/PrivacyScreen';
import RateUsScreen from '../screens/RateUsScreen';
import SearchScreen from '../screens/SearchScreen';
import SettingsScreen from '../screens/SettingsScreen';
import { palettes } from '../constants/colors';
import { AppSettingsContext } from '../context/AppSettingsContext';
import { categories } from '../data/categories';
import {
  getDailyQuote,
  getDailyTip,
  getRandomQuote,
} from '../utils/quoteHelper';
import { copyToClipboard } from '../utils/clipboard';
import { saveAppearance } from '../utils/settingsStorage';
import Header from '../components/Header';
import { View } from '../components/ThemedNative';
import BottomTabs from './BottomTabs';

const DEFAULT_SETTINGS = {
  theme: 'light',
  fontSize: '100',
  compactCards: false,
  showDailyTip: true,
};

export default function AppNavigator({ initialAppearance = DEFAULT_SETTINGS }) {
  const [navigationStack, setNavigationStack] = useState(['Home']);
  const activeScreen = navigationStack[navigationStack.length - 1];
  const [randomQuote, setRandomQuote] = useState(null);
  const [favoriteQuotes, setFavoriteQuotes] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(categories[0].name);
  const [rating, setRating] = useState(0);
  const [ratingSubmitted, setRatingSubmitted] = useState(false);
  const [dailyQuote, setDailyQuote] = useState(getDailyQuote);
  const [dailyTip, setDailyTip] = useState(getDailyTip);
  const [theme, setTheme] = useState(initialAppearance.theme);
  const [fontSize, setFontSize] = useState(Number(initialAppearance.fontSize));
  const [compactCards, setCompactCards] = useState(
    initialAppearance.compactCards,
  );
  const [showDailyTip, setShowDailyTip] = useState(
    initialAppearance.showDailyTip,
  );
  const palette = palettes[theme];
  const fontScale = fontSize / 100;
  const appSettings = useMemo(
    () => ({
      theme,
      fontSize,
      fontScale,
      compactCards,
      showDailyTip,
      colors: palette,
    }),
    [theme, fontSize, fontScale, compactCards, showDailyTip, palette],
  );

  const navigateTo = useCallback(screen => {
    setNavigationStack(current =>
      current[current.length - 1] === screen ? current : [...current, screen],
    );
  }, []);

  const goBack = useCallback(() => {
    if (navigationStack.length <= 1) {
      return false;
    }

    setNavigationStack(current => current.slice(0, -1));
    return true;
  }, [navigationStack.length]);

  useEffect(() => {
    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      goBack,
    );
    return () => subscription.remove();
  }, [goBack]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', state => {
      if (state === 'active') {
        setDailyQuote(getDailyQuote());
        setDailyTip(getDailyTip());
      }
    });
    return () => subscription.remove();
  }, []);

  const showRandomQuote = () => {
    setRandomQuote(getRandomQuote([dailyQuote, randomQuote]));
  };

  const toggleFavorite = quote => {
    setFavoriteQuotes(current =>
      current.includes(quote)
        ? current.filter(savedQuote => savedQuote !== quote)
        : [...current, quote],
    );
  };

  const openSecondaryScreen = screen => {
    navigateTo(screen);
  };

  const returnToPreviousScreen = goBack;

  const navigateToCategory = categoryName => {
    setSelectedCategory(categoryName);
    navigateTo('CategoryQuotes');
  };

  const persistSettings = (
    nextTheme,
    nextFontSize,
    nextCompactCards,
    nextShowDailyTip,
  ) => {
    saveAppearance(
      nextTheme,
      String(nextFontSize),
      nextCompactCards,
      nextShowDailyTip,
    ).catch(error => {
      console.warn('Could not save app settings.', error);
      Alert.alert(
        'Settings not saved',
        'Your choice is active now but could not be remembered for next time.',
      );
    });
  };

  const changeTheme = nextTheme => {
    setTheme(nextTheme);
    persistSettings(nextTheme, fontSize, compactCards, showDailyTip);
  };

  const changeFontSize = nextFontSize => {
    setFontSize(nextFontSize);
    persistSettings(theme, nextFontSize, compactCards, showDailyTip);
  };

  const changeCompactCards = nextCompactCards => {
    setCompactCards(nextCompactCards);
    persistSettings(theme, fontSize, nextCompactCards, showDailyTip);
  };

  const changeShowDailyTip = nextShowDailyTip => {
    setShowDailyTip(nextShowDailyTip);
    persistSettings(theme, fontSize, compactCards, nextShowDailyTip);
  };

  const resetSettings = () => {
    setTheme('light');
    setFontSize(100);
    setCompactCards(false);
    setShowDailyTip(true);
    persistSettings('light', 100, false, true);
  };

  let screen;
  switch (activeScreen) {
    case 'Categories':
      screen = (
        <CategoriesScreen
          onSelectCategory={navigateToCategory}
          onSearch={() => openSecondaryScreen('Search')}
        />
      );
      break;
    case 'CategoryQuotes':
      screen = (
        <CategoryQuotesScreen
          categoryName={selectedCategory}
          favoriteQuotes={favoriteQuotes}
          onToggleFavorite={toggleFavorite}
          onCopyQuote={copyToClipboard}
          onBack={returnToPreviousScreen}
        />
      );
      break;
    case 'Favorites':
      screen = (
        <FavoritesScreen
          favoriteQuotes={favoriteQuotes}
          onToggleFavorite={toggleFavorite}
          onCopyQuote={copyToClipboard}
          onSearch={() => openSecondaryScreen('Search')}
          onBack={returnToPreviousScreen}
        />
      );
      break;
    case 'Search':
      screen = (
        <SearchScreen
          favoriteQuotes={favoriteQuotes}
          onToggleFavorite={toggleFavorite}
          onCopyQuote={copyToClipboard}
          onBack={returnToPreviousScreen}
        />
      );
      break;
    case 'Rate':
      screen = (
        <RateUsScreen
          rating={rating}
          submitted={ratingSubmitted}
          onRate={value => {
            setRating(value);
            setRatingSubmitted(false);
          }}
          onSubmit={() => setRatingSubmitted(true)}
        />
      );
      break;
    case 'About':
      screen = <AboutScreen />;
      break;
    case 'Privacy':
      screen = <PrivacyScreen />;
      break;
    case 'Settings':
      screen = (
        <SettingsScreen
          theme={theme}
          fontSize={fontSize}
          compactCards={compactCards}
          showDailyTip={showDailyTip}
          onThemeChange={changeTheme}
          onFontSizeChange={changeFontSize}
          onCompactCardsChange={changeCompactCards}
          onShowDailyTipChange={changeShowDailyTip}
          onReset={resetSettings}
        />
      );
      break;
    default:
      screen = (
        <HomeScreen
          dailyQuote={dailyQuote}
          dailyTip={dailyTip}
          randomQuote={randomQuote}
          favoriteQuotes={favoriteQuotes}
          onShowRandomQuote={showRandomQuote}
          onToggleFavorite={toggleFavorite}
          onCopyQuote={copyToClipboard}
          onBrowseCategories={() => navigateTo('Categories')}
          onBrowseFavorites={() => openSecondaryScreen('Favorites')}
          onSearch={() => openSecondaryScreen('Search')}
          onExploreCategory={navigateToCategory}
        />
      );
  }

  return (
    <AppSettingsContext.Provider value={appSettings}>
      <View testID="app-root" style={styles.safeArea}>
        <StatusBar
          barStyle={theme === 'dark' ? 'light-content' : 'dark-content'}
          backgroundColor={palette.background}
        />
        <View style={styles.app}>
          <Header onOpenSettings={() => navigateTo('Settings')} />
          <View key={activeScreen} style={styles.screen}>
            {screen}
          </View>
          <BottomTabs
            activeScreen={
              [...navigationStack]
                .reverse()
                .find(candidateScreen =>
                  ['Home', 'Categories', 'Rate', 'About', 'Privacy'].includes(
                    candidateScreen,
                  ),
                ) || 'Home'
            }
            onNavigate={navigateTo}
          />
        </View>
      </View>
    </AppSettingsContext.Provider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: palettes.light.background,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 44,
    paddingBottom: Platform.OS === 'ios' ? 12 : 0,
  },
  app: { flex: 1, backgroundColor: palettes.light.background },
  screen: { flex: 1 },
});
