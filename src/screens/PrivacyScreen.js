import React from 'react';
import { StyleSheet } from 'react-native';
import { ScrollView, Text, View } from '../components/ThemedNative';
import ScreenIntro from '../components/ScreenIntro';
import colors from '../constants/colors';

const sections = [
  {
    title: 'Information we collect',
    body: 'None. MotivaNest does not ask for your name, account, contact details, location, or other personal information.',
  },
  {
    title: 'How the app works',
    body: 'Quotes, categories, and tips are included in the app. Search also checks only this bundled content on your device. The app does not connect to a server.',
  },
  {
    title: 'Favorites, ratings, and storage',
    body: 'Saved quotes, your selected category, and your rating stay in temporary app memory. They are cleared when the app closes; they are not written to a file, account, or cloud service.',
  },
  {
    title: 'Appearance settings',
    body: 'Your selected theme, text size, quote-card spacing, and daily-tip display preference are saved only in the device’s built-in app preferences so they can be restored next time. They are not sent or shared.',
  },
  {
    title: 'Permissions',
    body: 'MotivaNest does not request access to your contacts, location, photos, microphone, camera, or other device features.',
  },
  {
    title: 'Advertising and outside services',
    body: 'There are no advertisements, analytics, tracking tools, social sign-in, or third-party content services in MotivaNest.',
  },
  {
    title: 'Sharing',
    body: 'Your use of the app, searches, favorites, and ratings are not sent or shared with us or anyone else.',
  },
  {
    title: 'Changes to this policy',
    body: 'If the app’s privacy practices change, this page will be updated in a future version.',
  },
];

export default function PrivacyScreen() {
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <ScreenIntro
        eyebrow="PRIVACY"
        title="Your space stays yours."
        description="A plain-language look at what MotivaNest does with your information."
      />
      <View style={styles.promise}>
        <Text style={styles.promiseTitle}>No data collection</Text>
        <Text style={styles.promiseText}>
          This app needs no account or internet connection to work.
        </Text>
      </View>
      <Text style={styles.policyTitle}>Privacy policy</Text>
      {sections.map(section => (
        <View key={section.title} style={styles.section}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          <Text style={styles.sectionText}>{section.body}</Text>
        </View>
      ))}
      <Text style={styles.updated}>Last updated: December 2026</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 25, paddingBottom: 32 },
  promise: {
    padding: 17,
    borderRadius: 14,
    backgroundColor: '#E8EFE8',
    marginBottom: 25,
  },
  promiseTitle: { color: colors.mint, fontSize: 15, fontWeight: '700' },
  promiseText: {
    color: colors.text,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 5,
  },
  policyTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 5,
  },
  section: {
    paddingVertical: 15,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 6,
  },
  sectionText: { color: colors.muted, fontSize: 13, lineHeight: 20 },
  updated: {
    color: colors.muted,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 20,
  },
});
