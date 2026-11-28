using Microsoft.EntityFrameworkCore;
using Movues.Api.Data;
using Movues.Api.Features.Imdb;
using Movues.Api.Features.Movies;
using Movues.Api.Features.TvSeries;

namespace Movues.Api.Features.Tmdb;

public class TmdbImportService(
    IServiceScopeFactory scopeFactory,
    ILogger<TmdbImportService> logger
)
    : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken ct)
    {
        using var timer = new PeriodicTimer(TimeSpan.FromHours(24));

        do
        {
            try
            {
                using var scope = scopeFactory.CreateScope();
                var dbContext = scope.ServiceProvider.GetRequiredService<AppDbContext>();
                var tmdbService = scope.ServiceProvider.GetRequiredService<TmdbService>();

                await ImportMoviesAsync(dbContext, tmdbService);
                await ImportTvSeriesAsync(dbContext, tmdbService);
                await CleanupMoviesAsync(dbContext);
                await CleanupTvSeriesAsync(dbContext);
            }
            catch (Exception e)
            {
                logger.LogError(e, "[TMDB import] Import failed.");
            }

            try
            {
                using var scope = scopeFactory.CreateScope();
                var imdbImportService = scope.ServiceProvider.GetRequiredService<ImdbImportService>();

                await imdbImportService.ImportRatingsAsync(ct);
            }
            catch (Exception e)
            {
                logger.LogError(e, "[IMDb import] Import failed.");
            }
        } while
        (
            await timer.WaitForNextTickAsync(ct)
        );
    }


    private async Task ImportMoviesAsync(AppDbContext dbContext, TmdbService tmdbService)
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

                var movie = await dbContext.Movies
                    .Include(m => m.Genres)
                    .FirstOrDefaultAsync(m => m.Id == result.Id);

                if (movie == null)
                {
                    movie = new Movie();
                    dbContext.Movies.Add(movie);
                }

                movie.Id = result.Id;
                movie.Name = result.Title;
                movie.PosterPath = result.PosterPath;
                movie.Popularity = (int)Math.Round(result.Popularity);
                movie.VoteAverage = (int)Math.Round(result.VoteAverage * 10);
                movie.VoteCount = result.VoteCount;
                movie.ReleaseDate = DateOnly.Parse(result.ReleaseDate);
                movie.Genres = await dbContext.Genres
                    .Where(g => result.GenreIds.Contains(g.Id))
                    .ToListAsync();
            }

            await dbContext.SaveChangesAsync();

            logger.LogInformation(
                "[Movies import] Processed page {Page}/{Pages}.",
                page,
                response.TotalPages
            );

            if (page >= response.TotalPages) break;

            page++;
        }

        logger.LogInformation("[Movies import] Import done.");
    }

    private async Task ImportTvSeriesAsync(AppDbContext dbContext, TmdbService tmdbService)
    {
        logger.LogInformation("[TV import] Starting import.");

        var page = 1;

        while (true)
        {
            var response = await tmdbService.GetTvSeriesAsync(page);

            foreach (var result in response.Results)
            {
                if (result.PosterPath == null || result.Popularity < 5)
                    continue;

                var tvSeries = await dbContext.TvSeries
                    .Include(t => t.Genres)
                    .FirstOrDefaultAsync(t => t.Id == result.Id);

                if (tvSeries == null)
                {
                    tvSeries = new TvShow();
                    dbContext.TvSeries.Add(tvSeries);
                }

                tvSeries.Id = result.Id;
                tvSeries.Name = result.Name;
                tvSeries.PosterPath = result.PosterPath;
                tvSeries.Popularity = (int)Math.Round(result.Popularity);
                tvSeries.VoteAverage = (int)Math.Round(result.VoteAverage * 10);
                tvSeries.VoteCount = result.VoteCount;
                tvSeries.ReleaseDate = DateOnly.Parse(result.FirstAirDate);
                tvSeries.Genres = await dbContext.Genres
                    .Where(g => result.GenreIds.Contains(g.Id))
                    .ToListAsync();
            }

            await dbContext.SaveChangesAsync();

            logger.LogInformation(
                "[TV import] Processed page {Page}/{Pages}.",
                page,
                response.TotalPages
            );

            if (page >= response.TotalPages) break;

            page++;
        }

        logger.LogInformation("[TV import] Import done.");
    }

    private async Task CleanupMoviesAsync(AppDbContext dbContext)
    {
        logger.LogInformation("[Movies cleanup] Starting cleanup.");

        var cutoff = DateOnly.FromDateTime(DateTime.UtcNow.AddDays(-90));

        var deleted = await dbContext.Movies
            .Where(m => m.ReleaseDate < cutoff)
            .ExecuteDeleteAsync();

        logger.LogInformation("[Movies cleanup] Deleted {count} movies.", deleted);
    }

    private async Task CleanupTvSeriesAsync(AppDbContext dbContext)
    {
        logger.LogInformation("[TV cleanup] Starting cleanup.");

        var cutoff = DateOnly.FromDateTime(DateTime.UtcNow.AddDays(-90));

        var deleted = await dbContext.TvSeries
            .Where(t => t.ReleaseDate < cutoff)
            .ExecuteDeleteAsync();

        logger.LogInformation("[TV cleanup] Deleted {count} tv series.", deleted);
    }
}