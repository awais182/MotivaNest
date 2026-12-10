import React from 'react';
import { StyleSheet } from 'react-native';
import { Pressable, Text, View } from './ThemedNative';
import colors from '../constants/colors';

export default function CategoryCard({
  category,
  selected,
  quoteCount,
  onPress,
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Explore ${category.name} motivation`}
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        selected && styles.selected,
        pressed && styles.pressed,
      ]}
    >
      <View style={[styles.marker, { backgroundColor: category.color }]} />
      <View style={styles.copy}>
        <Text style={styles.name}>{category.name}</Text>
        <Text style={styles.description}>{category.description}</Text>
      </View>
      {quoteCount ? (
        <Text style={styles.count}>{quoteCount} quotes</Text>
      ) : null}
      <Text style={styles.arrow}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 69,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    backgroundColor: colors.surface,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 9,
  },
  selected: { borderColor: colors.gold, backgroundColor: colors.raised },
  marker: { width: 4, height: 34, borderRadius: 2, marginRight: 13 },
  copy: { flex: 1 },
  name: { color: colors.text, fontSize: 15, fontWeight: '700' },
  description: { color: colors.muted, fontSize: 12, marginTop: 4 },
  count: { color: colors.muted, fontSize: 11, fontWeight: '600' },
  arrow: { color: colors.muted, fontSize: 25, marginLeft: 8 },
  pressed: { opacity: 0.72 },
});
