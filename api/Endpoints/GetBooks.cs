using Gemstone.HomeLibrary.Dto;
using Gemstone.HomeLibrary.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Azure.Functions.Worker;

namespace Gemstone.HomeLibrary.Endpoints;

/// <summary>
///     Fetch books from the library.
/// </summary>
public class GetBooks(IBookService bookService)
{
    [Function("GetBooks")]
    public IActionResult Run([HttpTrigger(AuthorizationLevel.Anonymous, "get")] HttpRequest req)
    {
        return new JsonResult(new BooksResponse
        {
            Message = "Books retrieved.",
            Books = bookService.GetBooks()
        });
    }
}
