namespace Movues.Api.Features.Tmdb;

public sealed class TmdbNotFoundException(string id)
    : Exception($"No TMDB entry found for '{id}'");