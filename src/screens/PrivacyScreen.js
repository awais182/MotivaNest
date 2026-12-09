import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import ScreenIntro from '../components/ScreenIntro';
import colors from '../constants/colors';

const sections = [
  {
    title: 'What we collect',
    body: 'Nothing. MotivaNest does not ask for your name, account, contact details, location, or other personal information.',
  },
  {
    title: 'How the app works',
    body: 'Quotes, categories, and tips are included in the app. It works offline and does not send information to a server.',
  },
  {
    title: 'Permissions and storage',
    body: 'The app does not request device permissions. Your selected category, random quote, and rating stay in temporary app memory and are cleared when the app closes. Nothing is written to an account or cloud service.',
  },
  {
    title: 'Advertising and third parties',
    body: 'There are no ads, analytics, tracking, social sign-in, or external content services in MotivaNest.',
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
