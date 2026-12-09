import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import colors from '../constants/colors';

export default function CategoryCard({ category, selected, onPress }) {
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
  arrow: { color: colors.muted, fontSize: 25, marginLeft: 8 },
  pressed: { opacity: 0.72 },
});
