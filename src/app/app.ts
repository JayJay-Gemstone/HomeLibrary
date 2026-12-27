import {Component, computed, signal} from '@angular/core';
import {Book, describeBook} from './book';
import library from './books.json';
import {searchBooks, suggestFilters} from './search';

const allBooks: Book[] = [...library].sort((a, b) =>
  a.Author.localeCompare(b.Author) || a.Title.localeCompare(b.Title));

@Component({
  selector: 'app-root',
  templateUrl: './app.html'
})
export class App {
  search = signal('');
  books = computed(() => searchBooks(allBooks, this.search()));
  describe = describeBook;
  hints = computed(() => suggestFilters(this.search()));

  /**
   * Replace the word being typed with a filter, ready for the next word.
   */
  useFilter(filter: string) {
    this.search.update((search) => search.replace(/\S*$/, `${filter} `));
  }
}
