import {provideHttpClient} from '@angular/common/http';
import {HttpTestingController, provideHttpClientTesting} from '@angular/common/http/testing';
import {TestBed} from '@angular/core/testing';
import {ActivatedRouteSnapshot, RouterStateSnapshot} from '@angular/router';
import {firstValueFrom, Observable} from 'rxjs';
import {Library} from '../interfaces/library';
import {libraryResolver} from './library-resolver';

describe('libraryResolver', () => {
  let http: HttpTestingController;

  const resolve = () => firstValueFrom(TestBed.runInInjectionContext(() =>
    libraryResolver({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot)) as Observable<Library | null>);

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    http = TestBed.inject(HttpTestingController);
  });

  it('should fetch the library', async () => {
    const library: Library = {message: 'Books retrieved.', books: []};
    const result = resolve();
    http.expectOne('/api/GetBooks').flush(library);

    expect(await result).toEqual(library);
  });

  it('should return null when the request fails', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const result = resolve();
    http.expectOne('/api/GetBooks').flush('Failed', {status: 500, statusText: 'Server Error'});

    expect(await result).toBeNull();
    consoleError.mockRestore();
  });
});
