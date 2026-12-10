import React from 'react';
import {
  Pressable as NativePressable,
  ScrollView as NativeScrollView,
  Text as NativeText,
  TextInput as NativeTextInput,
  View as NativeView,
} from 'react-native';
import { useAppSettings } from '../context/AppSettingsContext';
import {
  mapThemeColor,
  mapThemeStyle,
  scaleTextStyle,
} from '../utils/themeStyles';

export function Text({ style, ...props }) {
  const { colors, fontScale } = useAppSettings();
  const themedStyle = mapThemeStyle(style, colors);

  return (
    <NativeText
      {...props}
      style={[themedStyle, scaleTextStyle(themedStyle || {}, fontScale)]}
    />
  );
}

export function View({ style, ...props }) {
  const { colors } = useAppSettings();
  return <NativeView {...props} style={mapThemeStyle(style, colors)} />;
}

export function Pressable({ style, ...props }) {
  const { colors } = useAppSettings();
  const themedStyle =
    typeof style === 'function'
      ? state => mapThemeStyle(style(state), colors)
      : mapThemeStyle(style, colors);

  return <NativePressable {...props} style={themedStyle} />;
}

export function ScrollView({ style, contentContainerStyle, ...props }) {
  const { colors } = useAppSettings();
  return (
    <NativeScrollView
      {...props}
      style={mapThemeStyle(style, colors)}
      contentContainerStyle={mapThemeStyle(contentContainerStyle, colors)}
    />
  );
}

export function TextInput({ style, placeholderTextColor, ...props }) {
  const { colors, fontScale } = useAppSettings();
  const themedStyle = mapThemeStyle(style, colors);

  return (
    <NativeTextInput
      {...props}
      placeholderTextColor={
        placeholderTextColor
          ? mapThemeColor(placeholderTextColor, colors)
          : undefined
      }
      style={[themedStyle, scaleTextStyle(themedStyle || {}, fontScale)]}
    />
  );
}
