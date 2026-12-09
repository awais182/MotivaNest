import React from 'react';
import ReactTestRenderer, { act } from 'react-test-renderer';
import { Text } from 'react-native';
import App from '../App';

test('navigates between all primary screens', async () => {
  let renderer: ReactTestRenderer.ReactTestRenderer;

  await act(async () => {
    renderer = ReactTestRenderer.create(<App />);
  });

  const expectText = (value: string) => {
    expect(
      renderer!.root
        .findAllByType(Text)
        .some(node => node.props.children === value),
    ).toBe(true);
  };
  const navigate = async (label: string, expectedText: string) => {
    const button = renderer!.root.findByProps({ accessibilityLabel: label });
    await act(async () => {
      button.props.onPress();
    });
    expectText(expectedText);
  };

  expectText('Daily Motivation & Life Tips');
  expectText("Today's quote");
  await navigate('Categories', 'CATEGORIES');
  await navigate('About Us', 'ABOUT MOTIVANEST');
  await navigate('Rate Us', 'RATE US');
  await navigate('Privacy', 'PRIVACY');
});

test('shows a random quote without changing the quote of the day', async () => {
  let renderer: ReactTestRenderer.ReactTestRenderer;

  await act(async () => {
    renderer = ReactTestRenderer.create(<App />);
  });

  const dailyQuote = renderer!.root.findByProps({ testID: 'daily-quote' }).props
    .children;
  const randomButton = renderer!.root.findByProps({
    accessibilityLabel: 'Show a random motivational quote',
  });

  await act(async () => {
    randomButton.props.onPress();
  });

  const firstRandomQuote = renderer!.root.findByProps({
    testID: 'random-quote',
  }).props.children;
  expect(
    renderer!.root.findByProps({ testID: 'daily-quote' }).props.children,
  ).toBe(dailyQuote);
  expect(firstRandomQuote).not.toBe(dailyQuote);

  await act(async () => {
    randomButton.props.onPress();
  });

  const nextRandomQuote = renderer!.root.findByProps({ testID: 'random-quote' })
    .props.children;
  expect(nextRandomQuote).not.toBe(firstRandomQuote);
  expect(
    renderer!.root.findByProps({ testID: 'daily-quote' }).props.children,
  ).toBe(dailyQuote);
});

test('home category shortcuts open the selected category', async () => {
  let renderer: ReactTestRenderer.ReactTestRenderer;

  await act(async () => {
    renderer = ReactTestRenderer.create(<App />);
  });

  await act(async () => {
    renderer!.root
      .findByProps({
        accessibilityLabel: 'Explore Study motivation',
      })
      .props.onPress();
  });

  expect(
    renderer!.root.findByProps({ testID: 'selected-category-quote' }),
  ).toBeTruthy();
});

test('keeps the selected rating in the current screen session', async () => {
  let renderer: ReactTestRenderer.ReactTestRenderer;

  await act(async () => {
    renderer = ReactTestRenderer.create(<App />);
  });

  await act(async () => {
    renderer!.root
      .findByProps({ accessibilityLabel: 'Rate Us' })
      .props.onPress();
  });
  await act(async () => {
    renderer!.root
      .findByProps({ accessibilityLabel: '5 stars' })
      .props.onPress();
  });
  await act(async () => {
    renderer!.root
      .findByProps({
        accessibilityLabel: 'Confirm this rating for the current session',
      })
      .props.onPress();
  });

  expect(
    renderer!.root
      .findAllByType(Text)
      .some(
        node =>
          node.props.children ===
          'Thanks for sharing a little encouragement with us.',
      ),
  ).toBe(true);
});
