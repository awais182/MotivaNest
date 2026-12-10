import React from 'react';
import { StyleSheet } from 'react-native';
import { Pressable, Text } from './ThemedNative';
import colors from '../constants/colors';

export default function PrimaryButton({
  title,
  onPress,
  disabled = false,
  accessibilityLabel,
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
      ]}
    >
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 18,
    borderRadius: 12,
    backgroundColor: colors.text,
  },
  text: {
    color: colors.surface,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '700',
  },
  disabled: { opacity: 0.4 },
  pressed: { opacity: 0.78 },
});
