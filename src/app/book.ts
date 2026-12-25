/**
 * A book in the library, as stored in `books.json`.
 */
export interface Book {
  Title: string,
  Author: string,
  ShelfLocation: string | null,
  IsReadByJay: boolean,
  IsReadByGemma: boolean
}
