import React, { useEffect, useRef } from 'react';
import { Animated, Image, StyleSheet, Text, View } from 'react-native';

const tagline = 'Daily motivation & tips';

function shuffledIndexes(length) {
  const indexes = Array.from({ length }, (_, index) => index);
  for (let index = indexes.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [indexes[index], indexes[swapIndex]] = [indexes[swapIndex], indexes[index]];
  }
  return indexes;
}

export default function SplashScreen() {
  const characters = Array.from(tagline);
  const animations = useRef(
    characters.map(() => new Animated.Value(0)),
  ).current;

  useEffect(() => {
    const order = shuffledIndexes(characters.length);
    const appear = Animated.stagger(
      32,
      order.map(index =>
        Animated.spring(animations[index], {
          toValue: 1,
          useNativeDriver: true,
          tension: 95,
          friction: 7,
        }),
      ),
    );
    const disappear = Animated.stagger(
      22,
      [...order].reverse().map(index =>
        Animated.timing(animations[index], {
          toValue: 0,
          duration: 170,
          useNativeDriver: true,
        }),
      ),
    );
    const animation = Animated.loop(
      Animated.sequence([
        appear,
        Animated.delay(500),
        disappear,
        Animated.delay(250),
      ]),
    );

    animation.start();
    return () => animation.stop();
  }, [animations, characters.length]);

  return (
    <View style={styles.container}>
      <Image source={require('../../LOGO.png')} style={styles.logo} />
      <Text style={styles.name}>MotivaNest</Text>
      <View
        accessible
        accessibilityLabel={tagline}
        testID="splash-tagline"
        style={styles.tagline}
      >
        {characters.map((character, index) => (
          <Animated.Text
            key={`${index}-${character}`}
            accessible={false}
            style={[
              styles.character,
              {
                opacity: animations[index],
                transform: [
                  {
                    translateY: animations[index].interpolate({
                      inputRange: [0, 1],
                      outputRange: [9, 0],
                    }),
                  },
                  {
                    scale: animations[index].interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.82, 1],
                    }),
                  },
                ],
              },
            ]}
          >
            {character === ' ' ? '\u00A0' : character}
          </Animated.Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F6F3ED',
  },
  logo: { width: 82, height: 82, borderRadius: 22, marginBottom: 17 },
  name: { color: '#202B3A', fontSize: 27, fontWeight: '700' },
  tagline: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: 8,
    paddingHorizontal: 22,
  },
  character: {
    color: '#697382',
    fontSize: 16,
    letterSpacing: 0.35,
  },
});
