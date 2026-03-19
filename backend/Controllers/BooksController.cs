using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Mission11Backend.Data;
using Mission11Backend.Models;

namespace Mission11Backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BooksController : ControllerBase
{
    private readonly BookStoreContext _context;

    public BooksController(BookStoreContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<PagedBooksResponse>> GetBooks(
        [FromQuery] int pageNumber = 1,
        [FromQuery] int pageSize = 10,
        [FromQuery] string sortDirection = "asc")
    {
        if (pageNumber < 1) pageNumber = 1;
        if (pageSize < 1) pageSize = 10;
        if (pageSize > 100) pageSize = 100;

        sortDirection = sortDirection?.Trim().ToLowerInvariant() ?? "asc";
        var isDesc = sortDirection == "desc";

        IQueryable<Book> query = _context.Books.AsNoTracking();
        query = isDesc ? query.OrderByDescending(b => b.Title) : query.OrderBy(b => b.Title);

        var totalCount = await query.CountAsync();
        var items = await query
            .Skip((pageNumber - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();

        return Ok(new PagedBooksResponse(totalCount, pageNumber, pageSize, items));
    }
}

public sealed record PagedBooksResponse(
    int TotalCount,
    int PageNumber,
    int PageSize,
    IReadOnlyList<Book> Items);

