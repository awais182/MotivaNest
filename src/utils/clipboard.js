import { NativeModules } from 'react-native';

export const copyToClipboard = text => {
  const clipboard = NativeModules.MotivaNestNative;
  if (!clipboard || typeof clipboard.copyText !== 'function') {
    return Promise.reject(new Error('Clipboard is not available.'));
  }

  return clipboard.copyText(text);
};
