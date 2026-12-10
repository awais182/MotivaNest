import React from 'react';
import ReactTestRenderer, { act } from 'react-test-renderer';
import { Text } from 'react-native';
import App from '../App';

jest.mock('../src/utils/settingsStorage', () => ({
  loadAppearance: jest.fn(() =>
    Promise.resolve({ theme: 'dark', fontSize: 'large' }),
  ),
}));

jest.mock('../src/screens/SplashScreen', () => {
  const ReactModule = require('react');
  const { Text: NativeText } = require('react-native');

  return function MockSplashScreen() {
    return ReactModule.createElement(
      NativeText,
      { testID: 'splash-tagline' },
      'Daily motivation & tips',
    );
  };
});

test('keeps the animated splash for four seconds before opening the app', async () => {
  jest.useFakeTimers();
  let renderer: ReactTestRenderer.ReactTestRenderer;

  await act(async () => {
    renderer = ReactTestRenderer.create(<App />);
    await Promise.resolve();
    await Promise.resolve();
  });

  expect(renderer!.root.findByProps({ testID: 'splash-tagline' })).toBeTruthy();

  await act(async () => {
    jest.advanceTimersByTime(3999);
  });
  expect(renderer!.root.findByProps({ testID: 'splash-tagline' })).toBeTruthy();

  await act(async () => {
    jest.advanceTimersByTime(1);
  });
  expect(renderer!.root.findByProps({ testID: 'daily-quote' })).toBeTruthy();

  await act(async () => {
    renderer!.root
      .findByProps({ accessibilityLabel: 'Settings' })
      .props.onPress();
  });
  expect(
    renderer!.root.findByProps({ testID: 'settings-font-size' }).props.children,
  ).toBe('120%');
  await act(async () => {
    renderer!.root.findByProps({ accessibilityLabel: 'Home' }).props.onPress();
  });
  expect(
    renderer!.root
      .findAllByType(Text)
      .some(node => node.props.children === "Today's quote"),
  ).toBe(true);

  await act(async () => {
    renderer!.unmount();
  });
  jest.useRealTimers();
});
