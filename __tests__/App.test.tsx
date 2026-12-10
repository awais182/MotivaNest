import React from 'react';
import ReactTestRenderer, { act } from 'react-test-renderer';
import { BackHandler, StyleSheet, Text, View } from 'react-native';
import App from '../src/navigation/AppNavigator';
import QuoteCard from '../src/components/QuoteCard';
import { categories } from '../src/data/categories';
import { quotes } from '../src/data/quotes';
import { tips } from '../src/data/tips';
import { saveAppearance } from '../src/utils/settingsStorage';

jest.mock('../src/utils/settingsStorage', () => ({
  saveAppearance: jest.fn(() => Promise.resolve(true)),
}));

test('navigates between all primary screens without an offline header badge', async () => {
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
  expect(
    renderer!.root
      .findAllByType(Text)
      .some(node => node.props.children === 'OFFLINE'),
  ).toBe(false);
  expect(
    renderer!.root
      .findAllByType(Text)
      .some(
        node =>
          node.props.children ===
          'Works offline. Nothing you do here is sent anywhere.',
      ),
  ).toBe(false);
  await navigate('Categories', 'CATEGORIES');
  await navigate('About Us', 'ABOUT MOTIVANEST');
  await navigate('Rate Us', 'RATE US');
  await navigate('Privacy', 'PRIVACY');
  await navigate('Settings', 'SETTINGS');
}, 15000);

test('custom text size and reading preferences apply app-wide and are saved', async () => {
  let renderer: ReactTestRenderer.ReactTestRenderer;
  (saveAppearance as jest.Mock).mockClear();

  await act(async () => {
    renderer = ReactTestRenderer.create(<App />);
  });
  await act(async () => {
    renderer!.root
      .findByProps({ accessibilityLabel: 'Settings' })
      .props.onPress();
  });
  await act(async () => {
    renderer!.root
      .findByProps({ accessibilityLabel: 'Set theme to dark' })
      .props.onPress();
  });

  const appRoot = renderer!.root
    .findAllByType(View)
    .find(node => node.props.testID === 'app-root');
  expect(StyleSheet.flatten(appRoot?.props.style).backgroundColor).toBe(
    '#121820',
  );
  await act(async () => {
    renderer!.root
      .findByProps({ accessibilityLabel: 'Increase text size' })
      .props.onPress();
  });
  await act(async () => {
    renderer!.root
      .findAllByProps({ accessibilityLabel: 'Compact quote cards' })
      .find(node => typeof node.props.onPress === 'function')!
      .props.onPress();
  });
  await act(async () => {
    renderer!.root
      .findAllByProps({ accessibilityLabel: 'Show daily life tip' })
      .find(node => typeof node.props.onPress === 'function')!
      .props.onPress();
  });
  await act(async () => {
    renderer!.root.findByProps({ accessibilityLabel: 'Home' }).props.onPress();
  });

  const dailyQuote = renderer!.root
    .findAllByType(Text)
    .find(node => node.props.testID === 'daily-quote');
  expect(StyleSheet.flatten(dailyQuote!.props.style).fontSize).toBe(22.05);
  expect(
    renderer!.root
      .findAllByType(Text)
      .some(node => node.props.children === 'A SMALL LIFE TIP'),
  ).toBe(false);
  expect(
    renderer!.root
      .findAllByType(View)
      .some(
        node =>
          node.props.style &&
          StyleSheet.flatten(node.props.style).padding === 15,
      ),
  ).toBe(true);
  expect(saveAppearance).toHaveBeenCalledWith('dark', '100', false, true);
  expect(saveAppearance).toHaveBeenCalledWith('dark', '105', false, true);
  expect(saveAppearance).toHaveBeenCalledWith('dark', '105', true, true);
  expect(saveAppearance).toHaveBeenCalledWith('dark', '105', true, false);

  await act(async () => {
    renderer!.root
      .findByProps({ accessibilityLabel: 'Settings' })
      .props.onPress();
  });
  await act(async () => {
    renderer!.root
      .findByProps({ accessibilityLabel: 'Reset all settings' })
      .props.onPress();
  });
  expect(saveAppearance).toHaveBeenCalledWith('light', '100', false, true);
  expect(
    StyleSheet.flatten(
      renderer!.root
        .findAllByType(View)
        .find(node => node.props.testID === 'app-root')?.props.style,
    ).backgroundColor,
  ).toBe('#F6F3ED');
  expect(
    renderer!.root.findByProps({ testID: 'settings-font-size' }).props.children,
  ).toBe('100%');
});

test('custom text size is bounded from 80% to 160%', async () => {
  let renderer: ReactTestRenderer.ReactTestRenderer;

  await act(async () => {
    renderer = ReactTestRenderer.create(<App />);
  });
  await act(async () => {
    renderer!.root
      .findByProps({ accessibilityLabel: 'Settings' })
      .props.onPress();
  });
  for (let index = 0; index < 4; index += 1) {
    await act(async () => {
      renderer!.root
        .findByProps({ accessibilityLabel: 'Decrease text size' })
        .props.onPress();
    });
  }
  expect(
    renderer!.root.findByProps({ testID: 'settings-font-size' }).props.children,
  ).toBe('80%');
  expect(
    renderer!.root.findByProps({ accessibilityLabel: 'Decrease text size' })
      .props.disabled,
  ).toBe(true);

  for (let index = 0; index < 16; index += 1) {
    await act(async () => {
      renderer!.root
        .findByProps({ accessibilityLabel: 'Increase text size' })
        .props.onPress();
    });
  }
  expect(
    renderer!.root.findByProps({ testID: 'settings-font-size' }).props.children,
  ).toBe('160%');
  expect(
    renderer!.root.findByProps({ accessibilityLabel: 'Increase text size' })
      .props.disabled,
  ).toBe(true);
});

test('Android back returns through previously opened screens', async () => {
  let renderer: ReactTestRenderer.ReactTestRenderer;
  let backHandler:
    | Parameters<typeof BackHandler.addEventListener>[1]
    | undefined;
  const backHandlerSpy = jest
    .spyOn(BackHandler, 'addEventListener')
    .mockImplementation((_event, handler) => {
      backHandler = handler;
      return { remove: jest.fn() };
    });

  await act(async () => {
    renderer = ReactTestRenderer.create(<App />);
  });
  await act(async () => {
    renderer!.root
      .findByProps({ accessibilityLabel: 'Categories' })
      .props.onPress();
  });
  await act(async () => {
    renderer!.root
      .findByProps({ accessibilityLabel: 'About Us' })
      .props.onPress();
  });

  expect(
    renderer!.root
      .findAllByType(Text)
      .some(node => node.props.children === 'ABOUT MOTIVANEST'),
  ).toBe(true);

  await act(async () => {
    backHandler?.(undefined as never);
  });
  expect(
    renderer!.root
      .findAllByType(Text)
      .some(node => node.props.children === 'CATEGORIES'),
  ).toBe(true);

  await act(async () => {
    backHandler?.(undefined as never);
  });
  expect(
    renderer!.root
      .findAllByType(Text)
      .some(node => node.props.children === "Today's quote"),
  ).toBe(true);

  backHandlerSpy.mockRestore();
});

test('bundles at least 100 unique quotes per category and 100 life tips', () => {
  expect(Object.values(quotes).flat()).toHaveLength(500);
  expect(
    Object.values(quotes).map(categoryQuotes => categoryQuotes.length),
  ).toEqual([100, 100, 100, 100, 100]);
  Object.values(quotes).forEach(categoryQuotes => {
    expect(new Set(categoryQuotes).size).toBe(categoryQuotes.length);
  });
  expect(tips).toHaveLength(100);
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

test('home category shortcuts open the matching quote list', async () => {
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
    renderer!.root
      .findAllByType(Text)
      .some(node => node.props.children === 'Study quotes'),
  ).toBe(true);
});

test('Explore lists all categories and opens the complete quote list', async () => {
  let renderer: ReactTestRenderer.ReactTestRenderer;

  await act(async () => {
    renderer = ReactTestRenderer.create(<App />);
  });

  await act(async () => {
    renderer!.root
      .findByProps({ accessibilityLabel: 'Categories' })
      .props.onPress();
  });

  categories.forEach(category => {
    expect(
      renderer!.root.findByProps({
        accessibilityLabel: `Explore ${category.name} motivation`,
      }),
    ).toBeTruthy();
  });

  const categoryName = 'Fitness' as keyof typeof quotes;
  await act(async () => {
    renderer!.root
      .findByProps({ accessibilityLabel: `Explore ${categoryName} motivation` })
      .props.onPress();
  });

  const renderedText = new Set(
    renderer!.root
      .findAllByType(Text)
      .map(node => node.props.children)
      .filter((child): child is string => typeof child === 'string'),
  );
  expect(renderedText.has(`${categoryName} quotes`)).toBe(true);
  expect(
    quotes[categoryName].filter(quote => renderedText.has(quote)),
  ).toHaveLength(100);

  await act(async () => {
    renderer!.root
      .findByProps({ accessibilityLabel: 'Back to previous screen' })
      .props.onPress();
  });
  expect(
    renderer!.root
      .findAllByType(Text)
      .some(node => node.props.children === 'CATEGORIES'),
  ).toBe(true);
}, 15000);

test('quote cards copy their text and show a success state', async () => {
  const copy = jest.fn().mockResolvedValue(true);
  let renderer: ReactTestRenderer.ReactTestRenderer;

  await act(async () => {
    renderer = ReactTestRenderer.create(
      <QuoteCard
        label="Test quote"
        quote="A useful thought."
        onAction={undefined}
        actionLabel={undefined}
        textTestID={undefined}
        onToggleFavorite={undefined}
        onCopy={copy}
      />,
    );
  });
  await act(async () => {
    renderer!.root
      .findByProps({ accessibilityLabel: 'Copy quote to clipboard' })
      .props.onPress();
  });

  expect(copy).toHaveBeenCalledWith('A useful thought.');
  expect(
    renderer!.root
      .findAllByType(Text)
      .some(node => node.props.children === 'Copied'),
  ).toBe(true);
});

test('favorites can be saved and removed in the current session', async () => {
  let renderer: ReactTestRenderer.ReactTestRenderer;

  await act(async () => {
    renderer = ReactTestRenderer.create(<App />);
  });

  const dailyQuote = renderer!.root.findByProps({ testID: 'daily-quote' }).props
    .children;
  await act(async () => {
    renderer!.root
      .findByProps({ accessibilityLabel: 'Add quote to favorites' })
      .props.onPress();
  });
  await act(async () => {
    renderer!.root
      .findByProps({ accessibilityLabel: 'Open saved quotes' })
      .props.onPress();
  });

  expect(
    renderer!.root
      .findAllByType(Text)
      .some(node => node.props.children === dailyQuote),
  ).toBe(true);

  await act(async () => {
    renderer!.root
      .findByProps({ accessibilityLabel: 'Remove quote from favorites' })
      .props.onPress();
  });
  expect(
    renderer!.root
      .findAllByType(Text)
      .some(node => node.props.children === 'Nothing saved just yet'),
  ).toBe(true);
});

test('search finds bundled tips locally', async () => {
  let renderer: ReactTestRenderer.ReactTestRenderer;

  await act(async () => {
    renderer = ReactTestRenderer.create(<App />);
  });
  await act(async () => {
    renderer!.root
      .findByProps({ accessibilityLabel: 'Search quotes and tips' })
      .props.onPress();
  });
  const search = renderer!.root.findByProps({
    accessibilityLabel: 'Search bundled quotes and tips',
  });
  await act(async () => {
    search.props.onChangeText('water');
  });

  expect(
    renderer!.root
      .findAllByType(Text)
      .some(
        node =>
          typeof node.props.children === 'string' &&
          node.props.children.includes('water'),
      ),
  ).toBe(true);
});

test('rating feedback changes for low and high star choices', async () => {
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
      .findByProps({ accessibilityLabel: '1 star' })
      .props.onPress();
  });
  expect(
    renderer!.root.findByProps({ testID: 'rating-feedback' }).props.children,
  ).toContain('Not good');

  await act(async () => {
    renderer!.root
      .findByProps({ accessibilityLabel: '5 stars' })
      .props.onPress();
  });
  expect(
    renderer!.root.findByProps({ testID: 'rating-feedback' }).props.children,
  ).toContain('Excellent');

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
          'Thanks for checking in. Your 5-star rating stays here only while this session is open.',
      ),
  ).toBe(true);
});
