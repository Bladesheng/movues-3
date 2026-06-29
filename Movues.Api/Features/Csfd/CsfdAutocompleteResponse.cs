using System.Text.Json.Serialization;

namespace Movues.Api.Features.Csfd;

public sealed class CsfdAutocompleteResponse
{
    [JsonPropertyName("films")] public required List<CsfdAutocompleteMedia> Films { get; init; }
    [JsonPropertyName("series")] public required List<CsfdAutocompleteMedia> Series { get; init; }
}

public sealed class CsfdAutocompleteMedia
{
    [JsonPropertyName("link")] public required string Link { get; init; }
    [JsonPropertyName("year")] public int Year { get; init; }
}