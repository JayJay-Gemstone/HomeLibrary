import {Component, computed, signal} from '@angular/core';
import {Book} from './book';
import library from './books.json';

const allBooks: Book[] = [...library].sort((a, b) =>
  a.Author.localeCompare(b.Author) || a.Title.localeCompare(b.Title));

/**
 * Lowercase the text and drop any apostrophes, as phones often type curly ones.
 */
const normalise = (text: string) => text.toLowerCase().replace(/['‘’]/g, '');

@Component({
  selector: 'app-root',
  templateUrl: './app.html'
})
export class App {
  search = signal('');

  /**
   * The books that contain every word of the search text, in any order, in their title, author or shelf.
   */
  books = computed(() => {
    const words = normalise(this.search()).split(/\s+/);

    return allBooks.filter((book) => {
      const text = normalise(`${book.Title} ${book.Author} ${book.ShelfLocation ?? ''}`);
      return words.every((word) => text.includes(word));
    });
  });
}
