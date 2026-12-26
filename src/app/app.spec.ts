import {ComponentFixture, TestBed} from '@angular/core/testing';
import {App} from './app';
import library from './books.json';

describe('App', () => {
  let fixture: ComponentFixture<App>;
  let page: HTMLElement;

  const searchFor = async (text: string) => {
    const searchBox = page.querySelector('input')!;
    searchBox.value = text;
    searchBox.dispatchEvent(new Event('input'));
    await fixture.whenStable();
  };

  const rows = () => Array.from(page.querySelectorAll('tbody tr'), (row) => row.textContent ?? '');

  beforeEach(async () => {
    fixture = TestBed.createComponent(App);
    page = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('should list every book', () => {
    expect(rows()).toHaveLength(library.length);
  });

  it('should search by title', async () => {
    const book = library[0];
    await searchFor(book.Title.toUpperCase());

    expect(rows().some((row) => row.includes(book.Title) && row.includes(book.Author))).toBe(true);
    expect(rows().length).toBeLessThan(library.length);
  });

  it('should search by author', async () => {
    const {Author} = library[0];
    await searchFor(Author);

    expect(rows()).toHaveLength(library.filter((book) => book.Author === Author).length);
  });

  it('should match words in any order', async () => {
    const book = library.find(({Author}) => Author.includes(', '))!;
    const [surname, firstName] = book.Author.split(', ');
    await searchFor(`${firstName} ${surname} ${book.Title}`);

    expect(rows().some((row) => row.includes(book.Title) && row.includes(book.Author))).toBe(true);
  });

  it('should match curly apostrophes', async () => {
    const book = library.find(({Title}) => Title.includes("'"))!;
    await searchFor(book.Title.replaceAll("'", '’'));

    expect(rows().some((row) => row.includes(book.Title))).toBe(true);
  });

  it('should show how many books are listed', async () => {
    const count = () => page.querySelector('[role=status]')?.textContent;
    expect(count()).toBe(`${library.length} books`);

    await searchFor('not a book we own');
    expect(count()).toBe('0 books');
  });

  it('should say when no books match the search', async () => {
    await searchFor('not a book we own');

    expect(rows()).toHaveLength(1);
    expect(rows()[0]).toContain('No books found.');
  });
});

describe('books.json', () => {
  it('should not list the same book twice', () => {
    const books = library.map((book) => `${book.Title} by ${book.Author}`.toLowerCase());

    expect(books.filter((book, index) => books.indexOf(book) !== index)).toEqual([]);
  });
});
