import {Book} from './book';
import {searchBooks} from './search';

const book = (Title: string, IsReadByJay: boolean, IsReadByGemma: boolean): Book =>
  ({
    Title,
    Author: 'Pratchett, Terry',
    ShelfLocation: '4.1',
    IsReadByJay,
    IsReadByGemma,
    Isbn: null,
    FirstPublished: null,
    Pages: null,
    IsFiction: null,
    Genre: null,
    Series: null,
    SeriesNumber: null,
    Cover: null
  });

const books = [
  book('Neither', false, false),
  book('Only Jay', true, false),
  book('Only Gemma', false, true),
  book('Both', true, true)
];

describe('searchBooks', () => {
  it.each([
    ['read:jay', ['Only Jay', 'Both']],
    ['unread:jay', ['Neither', 'Only Gemma']],
    ['read:gemma', ['Only Gemma', 'Both']],
    ['unread:gemma', ['Neither', 'Only Jay']],
    ['read:both', ['Both']],
    ['unread:both', ['Neither']],
    ['unread:', ['Neither']],
    ['unread:j', ['Neither', 'Only Gemma']],
    ['Unread: Jay', ['Neither', 'Only Gemma']],
    ['unread:jay read:gemma', ['Only Gemma']],
    ['terry unread:jay 4.1 only', ['Only Gemma']],
    ['unread: terry', ['Neither']],
    ['unread:bob', []]
  ])('should search for "%s"', (search, titles) => {
    expect(searchBooks(books, search).map(({Title}) => Title)).toEqual(titles);
  });
});
