using System.Text.Json.Serialization;

namespace Movues.Api.Features.Tmdb;

public sealed class TmdbMovie
{
    [JsonPropertyName("id")] public int Id { get; init; }

    [JsonPropertyName("title")] public required string Title { get; init; }

    [JsonPropertyName("poster_path")] public string? PosterPath { get; init; }

    [JsonPropertyName("popularity")] public double Popularity { get; init; }

    [JsonPropertyName("vote_average")] public double VoteAverage { get; init; }

    [JsonPropertyName("vote_count")] public int VoteCount { get; init; }

    [JsonPropertyName("release_date")] public required string ReleaseDate { get; init; }

    [JsonPropertyName("genre_ids")] public required List<int> GenreIds { get; init; }
}