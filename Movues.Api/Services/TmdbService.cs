using Microsoft.AspNetCore.WebUtilities;
using Movues.Api.Models.Tmdb;

namespace Movues.Api.Services;

public class TmdbService(HttpClient client)
{
    public async Task<TmdbMovieResponse> GetMoviesAsync(int page)
    {
        var url = QueryHelpers.AddQueryString(
            "discover/movie",
            new Dictionary<string, string?>
            {
                ["primary_release_date.gte"] = DateTime.UtcNow.AddDays(-90).ToString("yyyy-MM-dd"),
                ["sort_by"] = "primary_release_date.asc",
                ["language"] = "en-US",
                ["with_original_language"] = "en",
                ["page"] = page.ToString()
            }
        );

        var response = await client.GetAsync(url);
        response.EnsureSuccessStatusCode();

        return await response.Content.ReadFromJsonAsync<TmdbMovieResponse>() ??
               throw new Exception("Failed to deserialize TMDB response");
    }

    public async Task<TmdbTvResponse> GetTvSeriesAsync(int page)
    {
        var url = QueryHelpers.AddQueryString(
            "discover/tv",
            new Dictionary<string, string?>
            {
                ["first_air_date.gte"] = DateTime.UtcNow.AddDays(-90).ToString("yyyy-MM-dd"),
                ["sort_by"] = "first_air_date.asc",
                ["language"] = "en-US",
                ["with_original_language"] = "en",
                ["page"] = page.ToString()
            }
        );

        var response = await client.GetAsync(url);
        response.EnsureSuccessStatusCode();

        return await response.Content.ReadFromJsonAsync<TmdbTvResponse>() ??
               throw new Exception("Failed to deserialize TMDB response");
    }
}