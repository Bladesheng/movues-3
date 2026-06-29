namespace Movues.Api.Features.Genres;

public record GenreDto
{
    public int Id { get; init; }
    public required string Name { get; init; }
    public bool Movie { get; init; }
    public bool Tv { get; init; }
};