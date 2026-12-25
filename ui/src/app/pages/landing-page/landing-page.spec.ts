import {ComponentFixture, TestBed} from '@angular/core/testing';
import {Library} from '../../interfaces/library';
import {LandingPage} from './landing-page';

const library: Library = {
  message: 'Books retrieved.',
  books: [
    {title: 'Mort', author: 'Pratchett, Terry', shelfLocation: '2.5', isReadByJay: true, isReadByGemma: false},
    {title: 'Elsewhere', author: 'Zevin, Gabrielle', shelfLocation: null, isReadByJay: false, isReadByGemma: true}
  ]
};

describe('LandingPage', () => {
  let fixture: ComponentFixture<LandingPage>;
  let page: HTMLElement;

  const show = async (value: Library | null) => {
    fixture = TestBed.createComponent(LandingPage);
    fixture.componentRef.setInput('library', value);
    page = fixture.nativeElement;
    await fixture.whenStable();
  };

  const searchFor = async (text: string) => {
    const searchBox = page.querySelector('input')!;
    searchBox.value = text;
    searchBox.dispatchEvent(new Event('input'));
    await fixture.whenStable();
  };

  const rows = () => Array.from(page.querySelectorAll('tbody tr'), (row) => row.textContent ?? '');

  it('should list every book with its shelf and readers', async () => {
    await show(library);

    expect(rows()).toHaveLength(2);
    expect(rows()[0]).toContain('Mort');
    expect(rows()[0]).toContain('Pratchett, Terry');
    expect(rows()[0]).toContain('2.5');
    expect(rows()[0]).toContain('Jay has read this');
    expect(rows()[0]).toContain('Gemma has not read this');
  });

  it.each([
    ['title', 'mort'],
    ['author', 'PRATCHETT'],
    ['shelf', '2.5']
  ])('should search by %s', async (_, text) => {
    await show(library);
    await searchFor(text);

    expect(rows()).toHaveLength(1);
    expect(rows()[0]).toContain('Mort');
  });

  it('should say when no books match the search', async () => {
    await show(library);
    await searchFor('not a book we own');

    expect(page.textContent).toContain('No books found.');
  });

  it('should show an error when the library could not be loaded', async () => {
    await show(null);

    expect(page.querySelector('[role=alert]')?.textContent).toContain("couldn't be loaded");
    expect(page.querySelector('table')).toBeNull();
  });
});
