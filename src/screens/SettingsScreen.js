import React from 'react';
import { StyleSheet } from 'react-native';
import { Pressable, ScrollView, Text, View } from '../components/ThemedNative';
import ScreenIntro from '../components/ScreenIntro';
import colors from '../constants/colors';

const themeChoices = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

const MIN_FONT_SIZE = 80;
const MAX_FONT_SIZE = 160;
const FONT_SIZE_STEP = 5;

export default function SettingsScreen({
  theme,
  fontSize,
  compactCards,
  showDailyTip,
  onThemeChange,
  onFontSizeChange,
  onCompactCardsChange,
  onShowDailyTipChange,
  onReset,
}) {
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <ScreenIntro
        eyebrow="SETTINGS"
        title="Make it yours."
        description="Adjust colors, reading size, and what appears on Home."
      />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Theme</Text>
        <Text style={styles.description}>Choose light or dark colors.</Text>
        <View style={styles.options}>
          {themeChoices.map(choice => (
            <Option
              key={choice.value}
              label={choice.label}
              accessibilityLabel={`Set theme to ${choice.value}`}
              selected={theme === choice.value}
              onPress={() => onThemeChange(choice.value)}
            />
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Text size</Text>
        <Text style={styles.description}>
          Set a size that feels right. This applies throughout the app.
        </Text>
        <View style={styles.stepper}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Decrease text size"
            accessibilityState={{ disabled: fontSize <= MIN_FONT_SIZE }}
            disabled={fontSize <= MIN_FONT_SIZE}
            onPress={() => onFontSizeChange(fontSize - FONT_SIZE_STEP)}
            style={({ pressed }) => [
              styles.stepButton,
              fontSize <= MIN_FONT_SIZE && styles.disabledButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.stepButtonText}>−</Text>
          </Pressable>
          <Text
            testID="settings-font-size"
            accessibilityRole="text"
            style={styles.fontSizeValue}
          >
            {`${fontSize}%`}
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Increase text size"
            accessibilityState={{ disabled: fontSize >= MAX_FONT_SIZE }}
            disabled={fontSize >= MAX_FONT_SIZE}
            onPress={() => onFontSizeChange(fontSize + FONT_SIZE_STEP)}
            style={({ pressed }) => [
              styles.stepButton,
              fontSize >= MAX_FONT_SIZE && styles.disabledButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.stepButtonText}>+</Text>
          </Pressable>
        </View>
        <Text style={styles.rangeNote}>80% to 160%, in 5% steps</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Reading preferences</Text>
        <Text style={styles.description}>
          Tune the home screen and quote lists to suit you.
        </Text>
        <PreferenceToggle
          label="Compact quote cards"
          description="Fit more quotes on a screen with tighter spacing."
          value={compactCards}
          onValueChange={onCompactCardsChange}
          accessibilityLabel="Compact quote cards"
        />
        <PreferenceToggle
          label="Show daily life tip"
          description="Keep the short practical tip on the Home screen."
          value={showDailyTip}
          onValueChange={onShowDailyTipChange}
          accessibilityLabel="Show daily life tip"
        />
      </View>

      <View style={styles.storageNote}>
        <Text style={styles.storageTitle}>
          Your choices stay on this device
        </Text>
        <Text style={styles.storageText}>
          These preferences are saved locally for next time. They are never
          uploaded or shared.
        </Text>
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Reset all settings"
        onPress={onReset}
        style={({ pressed }) => [styles.reset, pressed && styles.pressed]}
      >
        <Text style={styles.resetText}>Reset all settings</Text>
      </Pressable>
    </ScrollView>
  );
}

function PreferenceToggle({
  label,
  description,
  value,
  onValueChange,
  accessibilityLabel,
}) {
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ checked: value }}
      onPress={() => onValueChange(!value)}
      style={({ pressed }) => [styles.preference, pressed && styles.pressed]}
    >
      <View style={styles.preferenceCopy}>
        <Text style={styles.preferenceTitle}>{label}</Text>
        <Text style={styles.preferenceDescription}>{description}</Text>
      </View>
      <View style={[styles.switch, value && styles.switchOn]}>
        <View style={[styles.switchThumb, value && styles.switchThumbOn]} />
      </View>
    </Pressable>
  );
}

function Option({ label, accessibilityLabel, selected, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.option,
        selected && styles.selectedOption,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.optionText, selected && styles.selectedText]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 25, paddingBottom: 32 },
  section: {
    padding: 18,
    marginBottom: 16,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  sectionTitle: { color: colors.text, fontSize: 16, fontWeight: '700' },
  description: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 5,
  },
  options: { flexDirection: 'row', gap: 8, marginTop: 15 },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
    marginTop: 16,
  },
  stepButton: {
    width: 48,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: colors.raised,
  },
  stepButtonText: { color: colors.text, fontSize: 23, fontWeight: '600' },
  disabledButton: { opacity: 0.4 },
  fontSizeValue: {
    minWidth: 64,
    color: colors.text,
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
  },
  rangeNote: {
    color: colors.muted,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 8,
  },
  preference: {
    minHeight: 66,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  preferenceCopy: { flex: 1 },
  preferenceTitle: { color: colors.text, fontSize: 14, fontWeight: '700' },
  preferenceDescription: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 3,
  },
  switch: {
    width: 44,
    height: 26,
    justifyContent: 'center',
    padding: 3,
    borderRadius: 13,
    backgroundColor: colors.border,
  },
  switchOn: { backgroundColor: colors.mint },
  switchThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.surface,
  },
  switchThumbOn: { alignSelf: 'flex-end' },
  option: {
    flex: 1,
    minHeight: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    backgroundColor: colors.raised,
  },
  selectedOption: {
    borderColor: colors.gold,
    backgroundColor: colors.softGold,
  },
  optionText: { color: colors.muted, fontSize: 13, fontWeight: '600' },
  selectedText: { color: colors.text, fontWeight: '700' },
  storageNote: {
    padding: 16,
    borderRadius: 14,
    backgroundColor: colors.softMint,
    marginTop: 6,
  },
  storageTitle: { color: colors.mint, fontSize: 14, fontWeight: '700' },
  storageText: {
    color: colors.text,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 6,
  },
  reset: { alignSelf: 'center', paddingVertical: 16 },
  resetText: { color: colors.muted, fontSize: 13, fontWeight: '700' },
  pressed: { opacity: 0.7 },
});
