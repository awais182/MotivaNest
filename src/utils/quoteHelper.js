import { quotes } from '../data/quotes';
import { tips } from '../data/tips';

const allQuotes = Object.values(quotes).flat();

const getDayOfYear = date => {
  const startOfYear = new Date(date.getFullYear(), 0, 0);
  return Math.floor((date - startOfYear) / 86400000);
};

export const getDailyQuote = (date = new Date()) => {
  const index = getDayOfYear(date) % allQuotes.length;
  return allQuotes[index];
};

export const getRandomQuote = excludingQuote => {
  const excludedQuotes = Array.isArray(excludingQuote)
    ? excludingQuote
    : [excludingQuote];
  const choices = allQuotes.filter(quote => !excludedQuotes.includes(quote));
  return choices[Math.floor(Math.random() * choices.length)];
};

export const getQuoteForCategory = (category, date = new Date()) => {
  const categoryQuotes = quotes[category];
  return categoryQuotes[getDayOfYear(date) % categoryQuotes.length];
};

export const getDailyTip = (date = new Date()) => {
  return tips[getDayOfYear(date) % tips.length];
};
