import React from 'react';
import { StyleSheet } from 'react-native';
import { Pressable, ScrollView, Text } from '../components/ThemedNative';
import QuoteCard from '../components/QuoteCard';
import ScreenIntro from '../components/ScreenIntro';
import colors from '../constants/colors';
import { quotes } from '../data/quotes';

export default function CategoryQuotesScreen({
  categoryName,
  favoriteQuotes,
  onToggleFavorite,
  onCopyQuote,
  onBack,
}) {
  const categoryQuotes = quotes[categoryName] || [];

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Back to previous screen"
        onPress={onBack}
        style={({ pressed }) => [styles.back, pressed && styles.pressed]}
      >
        <Text style={styles.backText}>‹ Back</Text>
      </Pressable>
      <ScreenIntro
        eyebrow="EXPLORE"
        title={`${categoryName} quotes`}
        description={`${categoryQuotes.length} thoughts to browse. Choose one to save or copy.`}
      />
      {categoryQuotes.length === 0 ? (
        <Text style={styles.empty}>
          No quotes are available in this category.
        </Text>
      ) : (
        categoryQuotes.map((quote, index) => (
          <QuoteCard
            key={`${categoryName}-${index}`}
            label={`${categoryName.toUpperCase()} · ${index + 1}`}
            quote={quote}
            isFavorite={favoriteQuotes.includes(quote)}
            onToggleFavorite={onToggleFavorite}
            onCopy={onCopyQuote}
          />
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 25, paddingBottom: 30 },
  back: { alignSelf: 'flex-start', marginBottom: 12, paddingVertical: 6 },
  backText: { color: colors.muted, fontSize: 14, fontWeight: '700' },
  pressed: { opacity: 0.7 },
  empty: { color: colors.muted, fontSize: 14, textAlign: 'center', margin: 20 },
});
