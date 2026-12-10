import React from 'react';
import { StyleSheet } from 'react-native';
import { Text, View } from './ThemedNative';
import colors from '../constants/colors';

export default function ScreenIntro({ eyebrow, title, description }) {
  return (
    <View style={styles.container}>
      <Text style={styles.eyebrow}>{eyebrow}</Text>
      <Text style={styles.title}>{title}</Text>
      {description ? (
        <Text style={styles.description}>{description}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 24 },
  eyebrow: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 10,
  },
  title: {
    color: colors.text,
    fontSize: 31,
    fontWeight: '700',
    lineHeight: 38,
    letterSpacing: -0.5,
  },
  description: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 9,
  },
});
