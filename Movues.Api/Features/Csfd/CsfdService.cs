using AngleSharp;
using AngleSharp.Dom;
using Microsoft.AspNetCore.WebUtilities;
using Microsoft.Extensions.Caching.Memory;
using Movues.Api.Features.Genres;

namespace Movues.Api.Features.Csfd;

public class CsfdService(
    HttpClient client,
    IMemoryCache cache
)
{
    public async Task<object?> GetDetailsAsync(MediaType mediaType, string name, int year)
    {
        var cacheKey = $"csfd_details_{mediaType}_{name}_{year}";
        if (cache.TryGetValue(cacheKey, out var cachedDetails))
            return cachedDetails;

        var descriptionUrl = await GetDescriptionUrl(mediaType, name, year);

        var details = await GetDescriptionPage(descriptionUrl);

        cache.Set(cacheKey, details, TimeSpan.FromDays(1));

        return details;
    }

    private async Task<string> GetDescriptionUrl(MediaType mediaType, string name, int year)
    {
        var url = QueryHelpers.AddQueryString(
            "https://www.csfd.cz/api/search/autocomplete/",
            new Dictionary<string, string?>
            {
                // Anything over 50 characters doesn't work.
                ["q"] = name[..Math.Min(50, name.Length)]
            }
        );
        var request = new HttpRequestMessage(HttpMethod.Get, url);
        request.Headers.Add("x-requested-with", "XMLHttpRequest");
        var response = await client.SendAsync(request);

        response.EnsureSuccessStatusCode();

        var responseData = await response.Content.ReadFromJsonAsync<CsfdAutocompleteResponse>() ??
                           throw new Exception("Failed to deserialize CSFD response");

        var mediaList = mediaType == MediaType.Movie ? responseData.Films : responseData.Series;

        return mediaList
                   // Movies sometimes get delayed - csfd and tmdb release years can be out of sync,
                   // so we try to pick the one with closest release year, but ignore anything further
                   // off than that (it's most likely a different movie with a similar name).
                   .Where(m => Math.Abs(m.Year - year) <= 1)
                   .MinBy(m => Math.Abs(m.Year - year))?
                   .Link
               ?? throw new CsfdNotFoundException(name, year);
    }

    private async Task<object> GetDescriptionPage(string detailUrl)
    {
        var request = new HttpRequestMessage(HttpMethod.Get, detailUrl);

        CsfdHeaders.ApplyTo(request);

        var response = await client.SendAsync(request);
        response.EnsureSuccessStatusCode();
        var content = await response.Content.ReadAsStringAsync();

        if (content.Contains("Making sure you're not a bot!"))
            throw new InvalidOperationException("CSFD bot detection triggered");

        var context = BrowsingContext.New(Configuration.Default);
        var document = await context.OpenAsync(req => req.Content(content));

        var rating = document
            .QuerySelector(".film-rating-average")?
            .TextContent
            .Trim()
            .TrimEnd('%')
            .Trim();

        var ratingCount = document
            .QuerySelector(".ratings-list .counter")?
            .TextContent
            .Trim()
            .Trim('(', ')');

        var colorRating = document
            .QuerySelector(".page-content")?.ClassList
            .FirstOrDefault(c => c.StartsWith("page-") && c != "page-content")
            ?.Replace("page-", "");

        var title = document
            .QuerySelector("h1")?
            .TextContent
            .Trim();

        var duration = document
            .QuerySelector(".origin")?
            .ChildNodes
            .LastOrDefault(n => n.NodeType == NodeType.Text)
            ?.TextContent
            .Trim();

        var plotElement = document.QuerySelector(".plot-full p");
        plotElement?.QuerySelector("em")?.Remove();
        var plot = plotElement?
            .TextContent
            .Trim();

        var details = new
        {
            detailUrl,
            rating,
            ratingCount,
            colorRating,
            title,
            duration,
            plot
        };

        return details;
    }
}