using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Movues.Api.Data;

namespace Movues.Api.Features.Genres;

[ApiController]
[Route("[controller]")]
public class GenreController(
    AppDbContext dbContext
) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IEnumerable<GenreDto>>> Get()
    {
        var genres = await dbContext.Genres
            .Select(g => new GenreDto
            {
                Id = g.Id,
                Name = g.Name,
                Movie = g.Movie,
                Tv = g.Tv
            })
            .ToListAsync();

        return Ok(genres);
    }
}