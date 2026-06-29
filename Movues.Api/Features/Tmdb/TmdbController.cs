using Microsoft.AspNetCore.Mvc;
using Movues.Api.Features.Genres;

namespace Movues.Api.Features.Tmdb;

[ApiController]
[Route("[controller]")]
public class TmdbController(
    TmdbService tmdbService
) : ControllerBase
{
    [HttpGet("{mediaType}/{id}")]
    public async Task<IActionResult> Detail(
        MediaType mediaType,
        string id
    )
    {
        try
        {
            var details = await tmdbService.GetDetailsAsync(mediaType, id);
            return Ok(details);
        }
        catch (TmdbNotFoundException)
        {
            return NotFound();
        }
    }
}