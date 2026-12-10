import React from 'react';
import { StyleSheet } from 'react-native';
import { Pressable, Text, View } from '../components/ThemedNative';
import colors from '../constants/colors';

const tabs = [
  { screen: 'Home', label: 'Home', shortLabel: 'Home' },
  { screen: 'Categories', label: 'Categories', shortLabel: 'Explore' },
  { screen: 'Rate', label: 'Rate Us', shortLabel: 'Rate' },
  { screen: 'About', label: 'About Us', shortLabel: 'About' },
  { screen: 'Privacy', label: 'Privacy', shortLabel: 'Privacy' },
];

export default function BottomTabs({ activeScreen, onNavigate }) {
  return (
    <View style={styles.navigation}>
      {tabs.map(tab => {
        const isActive = activeScreen === tab.screen;
        return (
          <Pressable
            key={tab.screen}
            accessibilityRole="button"
            accessibilityLabel={tab.label}
            accessibilityState={{ selected: isActive }}
            onPress={() => onNavigate(tab.screen)}
            style={({ pressed }) => [styles.tab, pressed && styles.pressed]}
          >
            <View
              style={[styles.indicator, isActive && styles.activeIndicator]}
            />
            <Text style={[styles.label, isActive && styles.activeText]}>
              {tab.shortLabel}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  navigation: {
    minHeight: 61,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    paddingHorizontal: 8,
  },
  tab: {
    flex: 1,
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 1,
  },
  indicator: {
    width: 20,
    height: 3,
    borderRadius: 2,
    marginBottom: 7,
  },
  activeIndicator: { backgroundColor: colors.gold },
  label: { color: colors.muted, fontSize: 10, fontWeight: '600' },
  activeText: { color: colors.text, fontWeight: '700' },
  pressed: { opacity: 0.72 },
});
