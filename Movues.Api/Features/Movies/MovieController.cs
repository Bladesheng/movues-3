using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Movues.Api.Data;

namespace Movues.Api.Features.Movies;

[ApiController]
[Route("[controller]")]
public class MovieController(
    AppDbContext dbContext
) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> Index(
        [FromQuery] int page = 1,
        [FromQuery] int popularity = 5,
        [FromQuery] int age = 30,
        [FromQuery] string order = "release_date",
        [FromQuery] List<int>? genres = null
    )
    {
        genres ??= [];

        var query = dbContext.Movies
            .Where(m => m.Popularity >= popularity)
            .Where(m => m.ReleaseDate >= DateOnly.FromDateTime(DateTime.UtcNow.AddDays(-age)));

        if (genres.Count != 0)
            query = query
                .Where(m => m.Genres
                    .Count(g => genres.Contains(g.Id)) == genres.Count);

        if (order == "release_date")
            query = query.OrderBy(m => m.ReleaseDate).ThenBy(m => m.Id);
        else
            query = query.OrderByDescending(m => m.Popularity).ThenBy(m => m.Id);

        var totalCount = await query.CountAsync();
        const int pageSize = 65;

        var movies = await query
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Select(m => new MovieDto
            {
                Name = m.Name,
                Id = m.Id,
                PosterPath = m.PosterPath,
                Popularity = m.Popularity,
                VoteAverage = m.VoteAverage,
                ReleaseDate = m.ReleaseDate
            })
            .ToListAsync();

        return Ok(new
        {
            movies,
            currentPage = page,
            pageSize,
            totalCount,
            pageCount = (int)Math.Ceiling(totalCount / (double)pageSize)
        });
    }
}