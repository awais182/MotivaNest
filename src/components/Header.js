import React from 'react';
import { Image, StyleSheet } from 'react-native';
import { Pressable, Text, View } from './ThemedNative';
import colors from '../constants/colors';

export default function Header({ onOpenSettings }) {
  return (
    <View style={styles.header}>
      <View style={styles.brand}>
        <Image source={require('../../LOGO.png')} style={styles.logo} />
        <View>
          <Text style={styles.name}>MotivaNest</Text>
          <Text style={styles.tagline}>Daily Motivation & Life Tips</Text>
        </View>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Settings"
        onPress={onOpenSettings}
        hitSlop={8}
        style={({ pressed }) => [
          styles.settingsButton,
          pressed && styles.pressed,
        ]}
      >
        <Text style={styles.settingsIcon}>⚙</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    minHeight: 68,
    paddingHorizontal: 19,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.background,
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logo: { width: 42, height: 42, borderRadius: 12 },
  name: { color: colors.text, fontSize: 15, fontWeight: '700' },
  tagline: { color: colors.muted, fontSize: 10, marginTop: 2 },
  settingsButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: colors.surface,
  },
  settingsIcon: { color: colors.muted, fontSize: 19 },
  pressed: { opacity: 0.7 },
});
