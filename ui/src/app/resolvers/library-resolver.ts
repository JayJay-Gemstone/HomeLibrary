import {inject} from '@angular/core';
import {ResolveFn} from '@angular/router';
import {catchError, of} from 'rxjs';
import {Library} from '../interfaces/library';
import {LibraryService} from '../services/library-service';

/**
 * Fetch the library before showing the page, or null if it couldn't be loaded.
 */
export const libraryResolver: ResolveFn<Library | null> = () =>
  inject(LibraryService)
    .getLibrary()
    .pipe(catchError((error) => {
      console.error('Failed to load the library', error);
      return of(null);
    }));
