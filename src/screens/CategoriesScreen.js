import React from 'react';
import { StyleSheet } from 'react-native';
import { Pressable, ScrollView, Text, View } from '../components/ThemedNative';
import CategoryCard from '../components/CategoryCard';
import ScreenIntro from '../components/ScreenIntro';
import colors from '../constants/colors';
import { categories } from '../data/categories';
import { quotes } from '../data/quotes';

export default function CategoriesScreen({ onSelectCategory, onSearch }) {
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
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Search quotes and tips"
        onPress={onSearch}
        style={({ pressed }) => [styles.searchLink, pressed && styles.pressed]}
      >
        <Text style={styles.searchIcon}>⌕</Text>
        <Text style={styles.searchText}>Search all quotes and tips</Text>
        <Text style={styles.searchArrow}>›</Text>
      </Pressable>
      <View style={styles.list}>
        {categories.map(category => (
          <CategoryCard
            key={category.name}
            category={category}
            quoteCount={quotes[category.name].length}
            onPress={() => onSelectCategory(category.name)}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 25, paddingBottom: 30 },
  list: { marginBottom: 14 },
  searchLink: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 17,
  },
  searchIcon: { color: colors.muted, fontSize: 20, marginRight: 10 },
  searchText: { color: colors.muted, fontSize: 13, flex: 1 },
  searchArrow: { color: colors.muted, fontSize: 24 },
  pressed: { opacity: 0.7 },
});
