namespace Movues.Api.Features.Csfd;

public sealed class CsfdNotFoundException(string name, int year)
    : Exception($"No CSFD entry found for '{name}' ({year})");