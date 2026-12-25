using Gemstone.HomeLibrary.Models;

namespace Gemstone.HomeLibrary.Services;

/// <summary>
///     Manage books in the library.
/// </summary>
public interface IBookService
{
    /// <summary>
    ///     Fetch all books from the library.
    /// </summary>
    /// <returns>All books, ordered by author and then title</returns>
    IReadOnlyCollection<Book> GetBooks();
}
