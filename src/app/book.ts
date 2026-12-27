/**
 * A book in the library, as stored in `books.json`.
 */
export interface Book {
  Title: string,
  Author: string,
  ShelfLocation: string | null,
  IsReadByJay: boolean,
  IsReadByGemma: boolean,
  Isbn: string | null,
  FirstPublished: number | null,
  Pages: number | null,
  IsFiction: boolean | null,
  Genre: string | null,
  Series: string | null,
  SeriesNumber: number | null,
  /** The name of an image in `public/covers`. */
  Cover: string | null
}

/**
 * Summarise the known details of a book, such as "2022 · 528 pages · Fantasy · The Tyrant Philosophers #1".
 */
export const describeBook = ({FirstPublished, Pages, Genre, Series, SeriesNumber}: Book) => [
  FirstPublished,
  Pages && `${Pages} pages`,
  Genre,
  Series && (SeriesNumber === null ? Series : `${Series} #${SeriesNumber}`)
].filter(Boolean).join(' · ');
