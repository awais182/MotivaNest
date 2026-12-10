import React, { useState } from 'react';
import { Alert, StyleSheet } from 'react-native';
import { Pressable, Text, View } from './ThemedNative';
import colors from '../constants/colors';
import { useAppSettings } from '../context/AppSettingsContext';

export default function QuoteCard({
  label,
  quote,
  onAction,
  actionLabel,
  textTestID,
  isFavorite = false,
  onToggleFavorite,
  onCopy,
}) {
  const [copied, setCopied] = useState(false);
  const { compactCards } = useAppSettings();

  const copyQuote = async () => {
    try {
      await onCopy(quote);
      setCopied(true);
    } catch {
      Alert.alert('Could not copy', 'Please try copying this quote again.');
    }
  };

  return (
    <View style={[styles.card, compactCards && styles.compactCard]}>
      <Text style={styles.label}>{label}</Text>
      <Text testID={textTestID} style={styles.quote}>
        {quote}
      </Text>
      {(onAction || onToggleFavorite || onCopy) && (
        <View style={styles.actions}>
          {onAction && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Show a random motivational quote"
              onPress={onAction}
              style={({ pressed }) => [
                styles.action,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.actionText}>{actionLabel}</Text>
              <Text style={styles.actionArrow}>↗</Text>
            </Pressable>
          )}
          {onToggleFavorite && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={
                isFavorite
                  ? 'Remove quote from favorites'
                  : 'Add quote to favorites'
              }
              accessibilityState={{ selected: isFavorite }}
              onPress={() => onToggleFavorite(quote)}
              style={({ pressed }) => [
                styles.favorite,
                pressed && styles.pressed,
              ]}
            >
              <Text
                style={[
                  styles.favoriteIcon,
                  isFavorite && styles.favoriteSelected,
                ]}
              >
                {isFavorite ? '★' : '☆'}
              </Text>
              <Text style={styles.actionText}>
                {isFavorite ? 'Saved' : 'Save'}
              </Text>
            </Pressable>
          )}
          {onCopy && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Copy quote to clipboard"
              onPress={copyQuote}
              style={({ pressed }) => [
                styles.favorite,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.actionText}>
                {copied ? 'Copied' : 'Copy'}
              </Text>
            </Pressable>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 21,
    marginBottom: 18,
  },
  compactCard: { padding: 15, marginBottom: 12 },
  label: {
    marginBottom: 14,
    color: colors.muted,
    fontSize: 12,
    fontWeight: '700',
  },
  quote: {
    color: colors.text,
    fontSize: 21,
    lineHeight: 30,
    fontWeight: '600',
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 5,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 18,
  },
  favorite: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 5,
  },
  favoriteIcon: { color: colors.muted, fontSize: 17 },
  favoriteSelected: { color: colors.gold },
  actionText: { color: colors.text, fontSize: 13, fontWeight: '700' },
  actionArrow: { color: colors.gold, fontSize: 17 },
  pressed: { opacity: 0.7 },
});
