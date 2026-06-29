namespace Movues.Api.Features.TvSeries;

public record TvShowDto
{
    public int Id { get; init; }
    public required string Name { get; init; }
    public required string PosterPath { get; init; }
    public int Popularity { get; init; }
    public int VoteAverage { get; init; }
    public DateOnly ReleaseDate { get; init; }
}