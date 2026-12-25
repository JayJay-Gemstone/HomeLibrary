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

- Pull the latest `main` before editing.
- Check for an existing entry before adding a book, allowing for small spelling differences.
- Put a new book next to the others by the same author, or in surname order if the author is new.
- New books are unread by both unless told otherwise. If no shelf is given, use `null` and mention it.
- Only change the read status of the person named. If it's unclear who read a book, or which book is meant, ask.
- Don't guess at spines that can't be read in a photo. List them and ask.
- Don't remove a book unless asked to.
- Keep the existing formatting (2-space indent), so that each commit shows only the books that changed.
- Check that the file is still valid JSON before committing.

## Committing

Jay is happy for book list updates to be pushed straight to `main`, with a short message such as "Mark Elsewhere as read by Gemma". This redeploys the live website. For changes to the app's code, ask first.
