import {Component, computed, input, signal} from '@angular/core';
import {Library} from '../../interfaces/library';

@Component({
  selector: 'app-landing-page',
  templateUrl: './landing-page.html'
})
export class LandingPage {
  /**
   * The library to show, or null if it couldn't be loaded.
   */
  library = input.required<Library | null>();

  search = signal('');

  /**
   * The books with a title, author or shelf that contains the search text.
   */
  books = computed(() => {
    const search = this.search().trim().toLowerCase();
    const books = this.library()?.books ?? [];

    return books.filter((book) =>
      [book.title, book.author, book.shelfLocation]
        .some((value) => value?.toLowerCase().includes(search)));
  });
}
