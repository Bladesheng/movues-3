using Microsoft.AspNetCore.Mvc;

namespace Movues.Api.Features.Imdb;

[ApiController]
[Route("[controller]")]
public class ImdbController(
    ImdbService imdbService
) : ControllerBase
{
    [HttpGet("{id}")]
    public async Task<IActionResult> Detail(
        string id
    )
    {
        var details = await imdbService.GetDetailsAsync(id);
        return Ok(details);
    }
}