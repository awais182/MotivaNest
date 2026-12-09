import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import colors from '../constants/colors';

export default function QuoteCard({
  label,
  quote,
  onAction,
  actionLabel,
  textTestID,
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>{label}</Text>
      <Text testID={textTestID} style={styles.quote}>
        {quote}
      </Text>
      {onAction && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Show a random motivational quote"
          onPress={onAction}
          style={({ pressed }) => [styles.action, pressed && styles.pressed]}
        >
          <Text style={styles.actionText}>{actionLabel}</Text>
          <Text style={styles.actionArrow}>↗</Text>
        </Pressable>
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
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 18,
    paddingVertical: 5,
  },
  actionText: { color: colors.text, fontSize: 13, fontWeight: '700' },
  actionArrow: { color: colors.gold, fontSize: 17 },
  pressed: { opacity: 0.7 },
});
