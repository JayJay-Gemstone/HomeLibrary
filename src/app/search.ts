import {Book} from './book';

/**
 * The names that can follow `read:` and `unread:`, and who they check.
 * Names can be shortened, and `both` is first so that it's used when there's no name.
 */
const readers: Record<string, ('IsReadByJay' | 'IsReadByGemma')[]> = {
  both: ['IsReadByJay', 'IsReadByGemma'],
  jay: ['IsReadByJay'],
  gemma: ['IsReadByGemma']
};

/**
 * The filters to suggest under the search box.
 */
const hints = [
  {filter: 'unread:jay', description: "Jay hasn't read"},
  {filter: 'unread:gemma', description: "Gemma hasn't read"},
  {filter: 'unread:both', description: 'Neither has read'},
  {filter: 'read:jay', description: 'Jay has read'},
  {filter: 'read:gemma', description: 'Gemma has read'},
  {filter: 'read:both', description: 'Both have read'}
];

/**
 * Lowercase the text and drop any apostrophes, as phones often type curly ones.
 */
const normalise = (text: string) => text.toLowerCase().replace(/['‘’]/g, '');

const matchesWord = (book: Book, text: string, word: string) => {
  const [, un, name] = word.match(/^(un)?read:(.*)$/) ?? [];
  if (name === undefined) {
    return text.includes(word);
  }

  const reader = Object.keys(readers).find((key) => key.startsWith(name));
  return reader !== undefined && readers[reader].every((field) => book[field] === !un);
};

/**
 * Find the books that match every word of the search, in any order.
 * A word is either a filter, such as `unread:jay`, or part of the title, author or shelf.
 */
export const searchBooks = (books: Book[], search: string) => {
  const words = normalise(search)
    // allow a space before the name, as phones often add one
    .replace(/read:\s+(?=(both|jay|gemma)\b)/g, 'read:')
    .split(/\s+/);

  return books.filter((book) => {
    const text = normalise(`${book.Title} ${book.Author} ${book.ShelfLocation ?? ''}`);
    return words.every((word) => matchesWord(book, text, word));
  });
};

/**
 * Suggest every filter for an empty search, or those that complete the last word.
 */
export const suggestFilters = (search: string) => {
  const word = search.toLowerCase().split(/\s+/).at(-1)!;

  return search && !word
    ? []
    : hints.filter(({filter}) => filter.startsWith(word) && filter !== word);
};
