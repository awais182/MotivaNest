import React from 'react';
import { Image, StyleSheet } from 'react-native';
import { ScrollView, Text, View } from '../components/ThemedNative';
import ScreenIntro from '../components/ScreenIntro';
import colors from '../constants/colors';

export default function AboutScreen() {
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <ScreenIntro
        eyebrow="ABOUT MOTIVANEST"
        title="A quieter kind of motivation."
        description="A few useful words for ordinary days — no streaks, pressure, or noise."
      />
      <View style={styles.story}>
        <Image source={require('../../LOGO.png')} style={styles.logo} />
        <Text style={styles.storyTitle}>Why we made it</Text>
        <Text style={styles.storyText}>
          Some days call for a big push. Most days, a small reminder is enough.
          MotivaNest brings together quotes, practical little tips, and a quiet
          place to collect words you want to remember.
        </Text>
      </View>
      <Text style={styles.detailHeading}>A few things you can do</Text>
      <Detail label="Start your day" value="Read a fresh daily quote and tip" />
      <Detail label="Find a focus" value="Browse five motivation categories" />
      <Detail
        label="Keep a thought"
        value="Save favorites until you close the app"
      />
      <Detail
        label="Find it quickly"
        value="Search quotes and tips on your device"
      />
      <View style={styles.privacyNote}>
        <Text style={styles.privacyTitle}>Simple by choice</Text>
        <Text style={styles.privacyCopy}>
          Made for useful words without accounts, ads, or trackers. Your rating
          and saved quotes stay in memory while the app is open. Theme and text
          size choices are saved only on this device.
        </Text>
      </View>
      <Text style={styles.version}>Version 1.0.0</Text>
    </ScrollView>
  );
}

function Detail({ label, value }) {
  return (
    <View style={styles.detail}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 25, paddingBottom: 30 },
  story: {
    padding: 19,
    borderRadius: 15,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 25,
  },
  logo: { width: 57, height: 57, borderRadius: 14, marginBottom: 18 },
  storyTitle: { color: colors.text, fontSize: 17, fontWeight: '700' },
  storyText: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 22,
    marginTop: 9,
  },
  detailHeading: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 5,
  },
  detail: {
    minHeight: 49,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  detailLabel: { color: colors.muted, fontSize: 13 },
  detailValue: {
    maxWidth: '60%',
    color: colors.text,
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'right',
  },
  privacyNote: {
    padding: 16,
    borderRadius: 14,
    backgroundColor: '#E8EFE8',
    marginTop: 23,
  },
  privacyTitle: { color: colors.mint, fontSize: 14, fontWeight: '700' },
  privacyCopy: {
    color: colors.text,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 6,
  },
  version: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 23,
    textAlign: 'center',
  },
});
