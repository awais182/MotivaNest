import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import colors from '../constants/colors';

export default function Header() {
  return (
    <View style={styles.header}>
      <View style={styles.brand}>
        <Image source={require('../../LOGO.png')} style={styles.logo} />
        <View>
          <Text style={styles.name}>MotivaNest</Text>
          <Text style={styles.tagline}>Daily Motivation & Life Tips</Text>
        </View>
      </View>
      <Text style={styles.offline}>OFFLINE</Text>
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
  offline: {
    color: colors.mint,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
