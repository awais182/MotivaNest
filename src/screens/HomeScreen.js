import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import CategoryCard from '../components/CategoryCard';
import QuoteCard from '../components/QuoteCard';
import ScreenIntro from '../components/ScreenIntro';
import colors from '../constants/colors';
import { categories } from '../data/categories';

export default function HomeScreen({
  dailyQuote,
  randomQuote,
  dailyTip,
  onShowRandomQuote,
  onBrowseCategories,
  onExploreCategory,
}) {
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

      <QuoteCard
        label="Today's quote"
        quote={dailyQuote}
        textTestID="daily-quote"
        actionLabel="Show me another"
        onAction={onShowRandomQuote}
      />

      {randomQuote ? (
        <QuoteCard
          label="One more thought"
          quote={randomQuote}
          textTestID="random-quote"
        />
      ) : null}

      <View style={styles.tip}>
        <Text style={styles.tipLabel}>A SMALL LIFE TIP</Text>
        <Text style={styles.tipText}>{dailyTip}</Text>
      </View>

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
      <Text style={styles.privacyNote}>
        Works offline. Nothing you do here is sent anywhere.
      </Text>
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
  privacyNote: {
    color: colors.muted,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 13,
  },
});
