# Home Library

Jay and Gemma's book collection. The list lives in `src/app/books.json`, which is built into the website.

## Updating the book list

Requests will usually be casual, such as "Gemma finished Elsewhere" or "new book: Dune, shelf 2.4", or a photo of a shelf.

Each book has exactly these fields:

| Field | Format |
| --- | --- |
| `Title` | Capitalise Each Word, including "The", "And" and "Of" |
| `Author` | "Surname, First name" |
| `ShelfLocation` | A string such as `"2.3"`, or `null` if unknown |
| `IsReadByJay` | `true` or `false` |
| `IsReadByGemma` | `true` or `false` |
| `Isbn` | 13-digit string without hyphens, such as `"9781801108447"` |
| `FirstPublished` | Year the book first came out in any edition, such as `2022` |
| `Pages` | Number of pages in our edition |
| `IsFiction` | `true` or `false` |
| `Genre` | One main genre from the list below |
| `Series` | Series name, or `null` if it isn't in one |
| `SeriesNumber` | Position in the series, such as `1` or `2.5` |
| `Cover` | Name of an image in `public/covers/`, such as `"9781801108447.webp"` |

The fields from `Isbn` onwards are `null` when unknown.

Genres:

- Fiction: Fantasy, Science Fiction, Horror, Crime & Thriller, Historical, Romance, Humour, Classics, General
- Non-fiction: Language, History, Science & Nature, Biography & Memoir, Travel, Food & Drink, Arts, Reference, General

When editing:

- Pull the latest `main` before editing.
- Check for an existing entry before adding a book, allowing for small spelling differences.
- Put a new book next to the others by the same author, or in surname order if the author is new.
- New books are unread by both unless told otherwise. If no shelf is given, use `null` and mention it.
- Only change the read status of the person named. If it's unclear who read a book, or which book is meant, ask.
- Don't guess at spines that can't be read in a photo. List them and ask.
- Don't remove a book unless asked to.
- Look up book details by ISBN on Open Library, but prefer the publisher's or a bookshop's page count for our edition.
- Try Open Library for covers, then Google Books. Save the image as `public/covers/<ISBN>.webp`, up to 240px wide.
- Look at every cover before using it, and compare its colours and artwork with a photo of our copy. An ISBN isn't enough, as printings can share one and the sources can show the wrong edition.
- For a new book, ask for a photo of the whole back cover, not just the barcode. If the back is too plain to compare, ask for the front too.
- If no image matches our copy, or there's no photo to compare with, leave `Cover` as `null` and ask for a photo of the front.
- List any details that are uncertain, rather than guessing.
- Keep the existing formatting (2-space indent), so that each commit shows only the books that changed.
- Check that the file is still valid JSON before committing.

## Committing

Jay is happy for book list updates to be pushed straight to `main`, with a short message such as "Mark Elsewhere as read by Gemma". This redeploys the live website. For changes to the app's code, ask first.
