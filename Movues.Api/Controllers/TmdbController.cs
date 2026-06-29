using Microsoft.AspNetCore.Mvc;
using Movues.Api.Models;
using Movues.Api.Models.Tmdb;
using Movues.Api.Services;

namespace Movues.Api.Controllers;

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