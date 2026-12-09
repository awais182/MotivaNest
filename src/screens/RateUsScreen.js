import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';
import ScreenIntro from '../components/ScreenIntro';
import colors from '../constants/colors';

export default function RateUsScreen({ rating, submitted, onRate, onSubmit }) {
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <ScreenIntro
        eyebrow="RATE US"
        title="How are we doing?"
        description="A quick rating helps you reflect on whether this little app is useful."
      />
      <View style={styles.card}>
        <Text style={styles.prompt}>Choose a number of stars</Text>
        <View style={styles.stars}>
          {[1, 2, 3, 4, 5].map(value => (
            <Pressable
              key={value}
              accessibilityRole="button"
              accessibilityLabel={`${value} ${value === 1 ? 'star' : 'stars'}`}
              accessibilityState={{ selected: rating === value }}
              onPress={() => onRate(value)}
              hitSlop={7}
              style={({ pressed }) => [
                styles.starButton,
                pressed && styles.pressed,
              ]}
            >
              <Text
                style={[styles.star, value <= rating && styles.starSelected]}
              >
                {value <= rating ? '★' : '☆'}
              </Text>
            </Pressable>
          ))}
        </View>
        <Text style={styles.hint}>
          {rating ? `${rating} out of 5` : 'Tap a star to get started'}
        </Text>
        <PrimaryButton
          title={submitted ? 'Done' : 'Confirm rating'}
          accessibilityLabel="Confirm this rating for the current session"
          onPress={onSubmit}
          disabled={!rating}
        />
        {submitted ? (
          <Text accessibilityLiveRegion="polite" style={styles.thanks}>
            Thanks for sharing a little encouragement with us.
          </Text>
        ) : null}
      </View>
      <Text style={styles.note}>
        Your rating is only kept in memory while the app is open. It isn’t sent
        or saved.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 25, paddingBottom: 30 },
  card: {
    alignItems: 'center',
    padding: 21,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
  },
  prompt: { color: colors.text, fontSize: 15, fontWeight: '600' },
  stars: { flexDirection: 'row', gap: 7, marginTop: 17 },
  starButton: { paddingHorizontal: 2, paddingVertical: 3 },
  star: { color: '#B9B5AC', fontSize: 36 },
  starSelected: { color: colors.gold },
  hint: { color: colors.muted, fontSize: 13, marginTop: 8, marginBottom: 20 },
  thanks: {
    color: colors.mint,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 16,
  },
  note: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 19,
    textAlign: 'center',
    marginTop: 18,
  },
  pressed: { opacity: 0.7 },
});
