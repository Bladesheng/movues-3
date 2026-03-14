namespace Movues.Api.Services;

public class ImportService(
    TmdbService tmdbService,
    ILogger<ImportService> logger
)
    : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken ct)
    {
        using var timer = new PeriodicTimer(TimeSpan.FromHours(24));

        do
        {
            await ImportMoviesAsync();
            await ImportTvSeriesAsync();
            await CleanupMoviesAsync();
            await CleanupTvSeriesAsync();
        } while
        (
            await timer.WaitForNextTickAsync(ct)
        );
    }


    private async Task ImportMoviesAsync()
    {
        logger.LogInformation("[Movies import] Starting import.");

        var page = 1;

        while (true)
        {
            var response = await tmdbService.GetMoviesAsync(page);

            foreach (var result in response.Results)
            {
                if (result.PosterPath == null || result.Popularity < 5)
                    continue;

                // todo updated/create Movie in db
                Console.WriteLine(result.Title);
            }

            logger.LogInformation(
                "[Movies import] Processed page {Page}/{Pages}.",
                page,
                response.TotalPages
            );

            // todo
            // if (page >= response.TotalPages) break;
            if (page >= 5) break;

            page++;
        }

        logger.LogInformation("[Movies import] Import done.");
    }

    private async Task ImportTvSeriesAsync()
    {
        logger.LogInformation("[TV import] Starting import.");
        logger.LogInformation("[TV import] Import done.");
    }

    private async Task CleanupMoviesAsync()
    {
        logger.LogInformation("[Movies cleanup] Starting cleanup.");
        logger.LogInformation("[Movies cleanup] Cleanup done.");
    }

    private async Task CleanupTvSeriesAsync()
    {
        logger.LogInformation("[TV cleanup] Starting cleanup.");
        logger.LogInformation("[TV cleanup] Cleanup done.");
    }
}