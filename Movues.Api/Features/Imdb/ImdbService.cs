using Microsoft.Extensions.Caching.Memory;
using Microsoft.Playwright;

namespace Movues.Api.Features.Imdb;

public class ImdbService(
    IMemoryCache cache
)
{
    public async Task<object?> GetDetailsAsync(string id)
    {
        var cacheKey = $"imdb_details_{id}";
        if (cache.TryGetValue(cacheKey, out var cachedDetails))
            return cachedDetails;

        using var playwright = await Playwright.CreateAsync();
        await using var browser = await playwright.Chromium.LaunchAsync();
        var context = await browser.NewContextAsync(new BrowserNewContextOptions
        {
            UserAgent =
                "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36"
        });
        var page = await context.NewPageAsync();

        await page.GotoAsync($"https://www.imdb.com/title/{id}");

        var ratingContainer = page.Locator("[data-testid='rating-histogram']");

        string? rating = null;
        string? voteCount = null;

        try
        {
            await ratingContainer.WaitForAsync(new LocatorWaitForOptions
            {
                Timeout = 5000
            });
            rating = await ratingContainer.Locator(".ipc-rating-star--rating").TextContentAsync();
            voteCount = await ratingContainer.Locator(".vote-count").TextContentAsync();
        }
        catch (TimeoutException)
        {
            // No rating yet (new movie).
        }

        await page.CloseAsync();

        var details = new { rating, voteCount };

        cache.Set(cacheKey, details, TimeSpan.FromDays(1));

        return details;
    }
}