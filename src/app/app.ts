import {Component, computed, signal} from '@angular/core';
import {Book} from './book';
import library from './books.json';

const allBooks: Book[] = [...library].sort((a, b) =>
  a.Author.localeCompare(b.Author) || a.Title.localeCompare(b.Title));

@Component({
  selector: 'app-root',
  templateUrl: './app.html'
})
export class App {
  search = signal('');

  /**
   * The books with a title, author or shelf that contains the search text.
   */
  books = computed(() => {
    const search = this.search().trim().toLowerCase();

    return allBooks.filter((book) =>
      [book.Title, book.Author, book.ShelfLocation]
        .some((value) => value?.toLowerCase().includes(search)));
  });
}
