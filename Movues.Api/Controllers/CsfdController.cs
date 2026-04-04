using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Movues.Api.Data;
using Movues.Api.Models;
using Movues.Api.Models.Csfd;
using Movues.Api.Services;

namespace Movues.Api.Controllers;

[ApiController]
[Route("[controller]")]
public class CsfdController(
    AppDbContext dbContext,
    CsfdService csfdService
) : ControllerBase
{
    [HttpGet("{mediaType}/{id}")]
    public async Task<IActionResult> Detail(
        MediaType mediaType,
        int id
    )
    {
        string name;
        int year;

        switch (mediaType)
        {
            case MediaType.Movie:
            {
                var movie = await dbContext.Movies.FirstOrDefaultAsync(m => m.Id == id);
                if (movie == null)
                    return NotFound();
                name = movie.Name;
                year = movie.ReleaseDate.Year;
                break;
            }
            case MediaType.Tv:
            {
                var tv = await dbContext.TvSeries.FirstOrDefaultAsync(t => t.Id == id);
                if (tv == null)
                    return NotFound();
                name = tv.Name;
                year = tv.ReleaseDate.Year;
                break;
            }
            default:
                return BadRequest("Invalid media type. Valid options are `movie` or `tv`.");
        }

        try
        {
            var details = await csfdService.GetDetailsAsync(mediaType, name, year);

            return Ok(details);
        }
        catch (CsfdNotFoundException)
        {
            return NotFound();
        }
    }
}