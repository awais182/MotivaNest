import React from 'react';
import { StyleSheet } from 'react-native';
import { ScrollView, Text, View } from '../components/ThemedNative';
import PrimaryButton from '../components/PrimaryButton';
import QuoteCard from '../components/QuoteCard';
import ScreenIntro from '../components/ScreenIntro';
import colors from '../constants/colors';

export default function FavoritesScreen({
  favoriteQuotes,
  onToggleFavorite,
  onCopyQuote,
  onSearch,
  onBack,
}) {
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <ScreenIntro
        eyebrow="YOUR SAVED QUOTES"
        title="Keep a few close."
        description="Saved quotes are only remembered until you close the app."
      />
      {favoriteQuotes.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>Nothing saved just yet</Text>
          <Text style={styles.emptyText}>
            Tap “Save” on a quote to keep it here for this session.
          </Text>
          <PrimaryButton title="Find a quote" onPress={onSearch} />
        </View>
      ) : (
        <>
          <Text style={styles.count}>
            {favoriteQuotes.length}{' '}
            {favoriteQuotes.length === 1 ? 'quote' : 'quotes'} saved
          </Text>
          {favoriteQuotes.map(quote => (
            <QuoteCard
              key={quote}
              label="Saved for this session"
              quote={quote}
              isFavorite
              onToggleFavorite={onToggleFavorite}
              onCopy={onCopyQuote}
            />
          ))}
        </>
      )}
      <PrimaryButton title="Back" onPress={onBack} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 25, paddingBottom: 30 },
  empty: {
    padding: 20,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    marginBottom: 16,
  },
  emptyTitle: { color: colors.text, fontSize: 16, fontWeight: '700' },
  emptyText: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 7,
    marginBottom: 17,
  },
  count: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 13,
  },
});
