using Microsoft.AspNetCore.Mvc;
using Movues.Api.Data;

namespace Movues.Api.Features.Imdb;

[ApiController]
[Route("[controller]")]
public class ImdbController(
    AppDbContext dbContext
) : ControllerBase
{
    [HttpGet("{id}")]
    public async Task<IActionResult> Detail(
        string id
    )
    {
        var rating = await dbContext.ImdbRatings.FindAsync(id);
        if (rating == null)
            return NotFound();

        return Ok(new { rating = rating.Rating, voteCount = rating.VoteCount });
    }
}
