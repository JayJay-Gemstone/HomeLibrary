using System.Text.Json;
using Gemstone.HomeLibrary.Models;

namespace Gemstone.HomeLibrary.Services;

/// <inheritdoc cref="IBookService" />
/// <remarks>
///     Registered as a singleton, so the books are only read from disk once.
///     `books.json` is deployed with the API, so any change to it arrives with a restart.
/// </remarks>
public class BookService : IBookService
{
    private readonly IReadOnlyCollection<Book> _books = LoadBooks();

    /// <inheritdoc cref="IBookService.GetBooks" />
    public IReadOnlyCollection<Book> GetBooks() => _books;

    /// <summary>
    ///     Load the books from the JSON file, ordered by author and then title.
    /// </summary>
    private static List<Book> LoadBooks()
    {
        var path = Path.Combine(AppContext.BaseDirectory, "books.json");
        var books = JsonSerializer.Deserialize<List<Book>>(File.ReadAllText(path)) ?? [];

        return books
            .OrderBy(b => b.Author)
            .ThenBy(b => b.Title)
            .ToList();
    }
}
