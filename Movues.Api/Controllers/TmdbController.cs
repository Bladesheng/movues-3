using Microsoft.AspNetCore.Mvc;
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
        string mediaType,
        string id
    )
    {
        var details = await tmdbService.GetDetailsAsync(mediaType, id);
        return Ok(details);
    }
}