import React, { useState } from 'react';
import { Platform, StatusBar, StyleSheet, View } from 'react-native';
import AboutScreen from '../screens/AboutScreen';
import CategoriesScreen from '../screens/CategoriesScreen';
import HomeScreen from '../screens/HomeScreen';
import PrivacyScreen from '../screens/PrivacyScreen';
import RateUsScreen from '../screens/RateUsScreen';
import colors from '../constants/colors';
import { categories } from '../data/categories';
import {
  getDailyQuote,
  getDailyTip,
  getRandomQuote,
} from '../utils/quoteHelper';
import Header from '../components/Header';
import BottomTabs from './BottomTabs';

export default function AppNavigator() {
  const [activeScreen, setActiveScreen] = useState('Home');
  const [randomQuote, setRandomQuote] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(categories[0].name);
  const [rating, setRating] = useState(0);
  const [ratingSubmitted, setRatingSubmitted] = useState(false);
  const dailyQuote = getDailyQuote();

  const showRandomQuote = () => {
    setRandomQuote(getRandomQuote([dailyQuote, randomQuote]));
  };

  const navigateToCategory = categoryName => {
    setSelectedCategory(categoryName);
    setActiveScreen('Categories');
  };

  let screen;
  switch (activeScreen) {
    case 'Categories':
      screen = (
        <CategoriesScreen
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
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
    default:
      screen = (
        <HomeScreen
          dailyQuote={dailyQuote}
          dailyTip={getDailyTip()}
          randomQuote={randomQuote}
          onShowRandomQuote={showRandomQuote}
          onBrowseCategories={() => setActiveScreen('Categories')}
          onExploreCategory={navigateToCategory}
        />
      );
  }

  return (
    <View style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <View style={styles.app}>
        <Header />
        <View key={activeScreen} style={styles.screen}>
          {screen}
        </View>
        <BottomTabs activeScreen={activeScreen} onNavigate={setActiveScreen} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 44,
    paddingBottom: Platform.OS === 'ios' ? 12 : 0,
  },
  app: { flex: 1, backgroundColor: colors.background },
  screen: { flex: 1 },
});
