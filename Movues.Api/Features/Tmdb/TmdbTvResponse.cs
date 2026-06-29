using System.Text.Json.Serialization;

namespace Movues.Api.Features.Tmdb;

public sealed class TmdbTvResponse
{
    [JsonPropertyName("page")] public int Page { get; init; }

    [JsonPropertyName("results")] public required List<TmdbTv> Results { get; init; }

    [JsonPropertyName("total_pages")] public int TotalPages { get; init; }

    [JsonPropertyName("total_results")] public int TotalResults { get; init; }
}