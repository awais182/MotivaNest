import React, { useMemo, useState } from 'react';
import { StyleSheet } from 'react-native';
import {
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from '../components/ThemedNative';
import PrimaryButton from '../components/PrimaryButton';
import QuoteCard from '../components/QuoteCard';
import ScreenIntro from '../components/ScreenIntro';
import colors from '../constants/colors';
import { quotes } from '../data/quotes';
import { tips } from '../data/tips';

const searchableItems = [
  ...Object.entries(quotes).flatMap(([category, categoryQuotes]) =>
    categoryQuotes.map(quote => ({ type: 'quote', category, text: quote })),
  ),
  ...tips.map(tip => ({ type: 'tip', category: 'Life tip', text: tip })),
];

export default function SearchScreen({
  favoriteQuotes,
  onToggleFavorite,
  onCopyQuote,
  onBack,
}) {
  const [query, setQuery] = useState('');
  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    if (!normalizedQuery) {
      return [];
    }

    return searchableItems.filter(
      item =>
        item.text.toLocaleLowerCase().includes(normalizedQuery) ||
        item.category.toLocaleLowerCase().includes(normalizedQuery),
    );
  }, [query]);

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <ScreenIntro
        eyebrow="SEARCH"
        title="Find the words you need."
        description="Search the quotes and tips already included in MotivaNest."
      />
      <View style={styles.searchBox}>
        <Text style={styles.searchIcon}>⌕</Text>
        <TextInput
          accessibilityLabel="Search bundled quotes and tips"
          value={query}
          onChangeText={setQuery}
          placeholder="Try “focus” or “Fitness”"
          placeholderTextColor={colors.muted}
          returnKeyType="search"
          autoCorrect={false}
          style={styles.input}
        />
        {query.length > 0 && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Clear search"
            onPress={() => setQuery('')}
            hitSlop={8}
          >
            <Text style={styles.clear}>×</Text>
          </Pressable>
        )}
      </View>
      {query.trim().length === 0 ? (
        <Text style={styles.message}>
          Search by a word or category. Your search stays on this device.
        </Text>
      ) : results.length === 0 ? (
        <Text style={styles.message}>No matches yet. Try another word.</Text>
      ) : (
        <>
          <Text style={styles.resultCount}>
            {results.length} {results.length === 1 ? 'result' : 'results'}
          </Text>
          {results.map((item, index) =>
            item.type === 'quote' ? (
              <QuoteCard
                key={`${item.category}-${item.text}`}
                label={item.category}
                quote={item.text}
                isFavorite={favoriteQuotes.includes(item.text)}
                onToggleFavorite={onToggleFavorite}
                onCopy={onCopyQuote}
              />
            ) : (
              <View key={`tip-${index}`} style={styles.tip}>
                <Text style={styles.tipLabel}>LIFE TIP</Text>
                <Text style={styles.tipText}>{item.text}</Text>
              </View>
            ),
          )}
        </>
      )}
      <PrimaryButton title="Back" onPress={onBack} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 25, paddingBottom: 30 },
  searchBox: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    marginBottom: 18,
  },
  searchIcon: { color: colors.muted, fontSize: 21, marginRight: 10 },
  input: { flex: 1, color: colors.text, fontSize: 14, paddingVertical: 10 },
  clear: { color: colors.muted, fontSize: 22, paddingLeft: 8 },
  message: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    paddingHorizontal: 14,
    marginTop: 12,
    marginBottom: 22,
  },
  resultCount: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 12,
  },
  tip: {
    padding: 18,
    borderRadius: 15,
    backgroundColor: '#F1E7D5',
    marginBottom: 13,
  },
  tipLabel: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 8,
  },
  tipText: { color: colors.text, fontSize: 15, lineHeight: 22 },
});
