import React from 'react';
import { StyleSheet } from 'react-native';
import { Pressable, ScrollView, Text, View } from '../components/ThemedNative';
import CategoryCard from '../components/CategoryCard';
import QuoteCard from '../components/QuoteCard';
import ScreenIntro from '../components/ScreenIntro';
import colors from '../constants/colors';
import { categories } from '../data/categories';
import { useAppSettings } from '../context/AppSettingsContext';

export default function HomeScreen({
  dailyQuote,
  randomQuote,
  dailyTip,
  onShowRandomQuote,
  onBrowseCategories,
  onExploreCategory,
  favoriteQuotes,
  onToggleFavorite,
  onCopyQuote,
  onBrowseFavorites,
  onSearch,
}) {
  const { showDailyTip } = useAppSettings();

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <ScreenIntro
        eyebrow="A MOMENT FOR YOU"
        title="A little encouragement for today."
        description="Take a breath, find a thought that helps, and carry on at your own pace."
      />

      <View style={styles.quickLinks}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Search quotes and tips"
          onPress={onSearch}
          style={({ pressed }) => [styles.quickLink, pressed && styles.pressed]}
        >
          <Text style={styles.quickLinkIcon}>⌕</Text>
          <Text style={styles.quickLinkText}>Search</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open saved quotes"
          onPress={onBrowseFavorites}
          style={({ pressed }) => [styles.quickLink, pressed && styles.pressed]}
        >
          <Text style={styles.quickLinkIcon}>☆</Text>
          <Text style={styles.quickLinkText}>
            Saved{' '}
            {favoriteQuotes.length > 0 ? `(${favoriteQuotes.length})` : ''}
          </Text>
        </Pressable>
      </View>

      <QuoteCard
        label="Today's quote"
        quote={dailyQuote}
        textTestID="daily-quote"
        actionLabel="Show me another"
        onAction={onShowRandomQuote}
        isFavorite={favoriteQuotes.includes(dailyQuote)}
        onToggleFavorite={onToggleFavorite}
        onCopy={onCopyQuote}
      />

      {randomQuote ? (
        <QuoteCard
          label="One more thought"
          quote={randomQuote}
          textTestID="random-quote"
          isFavorite={favoriteQuotes.includes(randomQuote)}
          onToggleFavorite={onToggleFavorite}
          onCopy={onCopyQuote}
        />
      ) : null}

      {showDailyTip ? (
        <View style={styles.tip}>
          <Text style={styles.tipLabel}>A SMALL LIFE TIP</Text>
          <Text style={styles.tipText}>{dailyTip}</Text>
        </View>
      ) : null}

      <View style={styles.sectionHeading}>
        <View>
          <Text style={styles.sectionTitle}>Choose a focus</Text>
          <Text style={styles.sectionNote}>A few places to start</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Browse all motivation categories"
          onPress={onBrowseCategories}
          hitSlop={8}
        >
          <Text style={styles.seeAll}>See all</Text>
        </Pressable>
      </View>
      {categories.slice(0, 3).map(category => (
        <CategoryCard
          key={category.name}
          category={category}
          selected={false}
          onPress={() => onExploreCategory(category.name)}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 25, paddingBottom: 28 },
  tip: {
    padding: 17,
    marginBottom: 26,
    borderRadius: 14,
    backgroundColor: '#F1E7D5',
  },
  quickLinks: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 15,
  },
  quickLink: {
    flex: 1,
    minHeight: 43,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  quickLinkIcon: { color: colors.gold, fontSize: 17 },
  quickLinkText: { color: colors.text, fontSize: 12, fontWeight: '700' },
  pressed: { opacity: 0.7 },
  tipLabel: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 7,
  },
  tipText: { color: colors.text, fontSize: 15, lineHeight: 22 },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 13,
  },
  sectionTitle: { color: colors.text, fontSize: 18, fontWeight: '700' },
  sectionNote: { color: colors.muted, fontSize: 12, marginTop: 3 },
  seeAll: { color: colors.text, fontSize: 13, fontWeight: '700' },
});
