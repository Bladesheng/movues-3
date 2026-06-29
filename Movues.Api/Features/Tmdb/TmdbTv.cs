using System.Text.Json.Serialization;

namespace Movues.Api.Features.Tmdb;

public sealed class TmdbTv
{
    [JsonPropertyName("id")] public int Id { get; init; }

    [JsonPropertyName("name")] public required string Name { get; init; }

    [JsonPropertyName("poster_path")] public string? PosterPath { get; init; }

    [JsonPropertyName("popularity")] public double Popularity { get; init; }

    [JsonPropertyName("vote_average")] public double VoteAverage { get; init; }

    [JsonPropertyName("vote_count")] public int VoteCount { get; init; }

    [JsonPropertyName("first_air_date")] public required string FirstAirDate { get; init; }

    [JsonPropertyName("genre_ids")] public required List<int> GenreIds { get; init; }
}