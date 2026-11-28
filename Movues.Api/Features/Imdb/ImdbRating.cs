namespace Movues.Api.Features.Imdb;

public class ImdbRating
{
    // IMDb title id, e.g. "tt0111161".
    public string Id { get; set; } = null!;

    public double Rating { get; set; }
    public int VoteCount { get; set; }
}
