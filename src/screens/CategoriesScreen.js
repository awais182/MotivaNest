import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import CategoryCard from '../components/CategoryCard';
import ScreenIntro from '../components/ScreenIntro';
import colors from '../constants/colors';
import { categories } from '../data/categories';
import { getQuoteForCategory } from '../utils/quoteHelper';

export default function CategoriesScreen({
  selectedCategory,
  onSelectCategory,
}) {
  const selected =
    categories.find(item => item.name === selectedCategory) || categories[0];

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <ScreenIntro
        eyebrow="CATEGORIES"
        title="What’s on your mind?"
        description="Pick a topic for a thought to take with you."
      />
      <View style={styles.list}>
        {categories.map(category => (
          <CategoryCard
            key={category.name}
            category={category}
            selected={selected.name === category.name}
            onPress={() => onSelectCategory(category.name)}
          />
        ))}
      </View>
      <View style={styles.quote}>
        <Text style={styles.quoteLabel}>
          A THOUGHT FOR {selected.name.toUpperCase()}
        </Text>
        <Text testID="selected-category-quote" style={styles.quoteText}>
          {getQuoteForCategory(selected.name)}
        </Text>
      </View>
      <Text style={styles.note}>All quotes are included with the app.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 25, paddingBottom: 30 },
  list: { marginBottom: 14 },
  quote: {
    padding: 19,
    borderRadius: 15,
    backgroundColor: colors.raised,
  },
  quoteLabel: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 10,
  },
  quoteText: {
    color: colors.text,
    fontSize: 18,
    lineHeight: 27,
    fontWeight: '600',
  },
  note: {
    color: colors.muted,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 17,
  },
});
