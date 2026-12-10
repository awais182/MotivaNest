import { StyleSheet } from 'react-native';
import { palettes } from '../constants/colors';

const colorRoles = Object.fromEntries(
  Object.entries(palettes.light).map(([role, color]) => [color, role]),
);

const colorProperties = new Set([
  'backgroundColor',
  'borderBottomColor',
  'borderColor',
  'borderLeftColor',
  'borderRightColor',
  'borderTopColor',
  'color',
  'selectionColor',
  'tintColor',
  'underlineColorAndroid',
]);

export function mapThemeStyle(style, colors) {
  const resolvedStyle = StyleSheet.flatten(style);
  if (!resolvedStyle) {
    return style;
  }

  return Object.fromEntries(
    Object.entries(resolvedStyle).map(([property, value]) => {
      if (colorProperties.has(property)) {
        return [property, mapThemeColor(value, colors)];
      }
      return [property, value];
    }),
  );
}

export function mapThemeColor(color, colors) {
  const role = colorRoles[color];
  return role ? colors[role] : color;
}

export function scaleTextStyle(style, fontScale) {
  const scaledStyle = { ...style };
  const baseFontSize =
    typeof scaledStyle.fontSize === 'number' ? scaledStyle.fontSize : 14;
  scaledStyle.fontSize = baseFontSize * fontScale;

  if (typeof scaledStyle.lineHeight === 'number') {
    scaledStyle.lineHeight *= fontScale;
  }

  return scaledStyle;
}
