using System.Globalization;
using System.IO.Compression;
using Microsoft.EntityFrameworkCore;
using Movues.Api.Data;
using Npgsql;
using NpgsqlTypes;

namespace Movues.Api.Features.Imdb;

/// <summary>
/// Replaces the ImdbRatings table with IMDb's daily non-commercial ratings dataset.
/// https://developer.imdb.com/non-commercial-datasets/
/// </summary>
public class ImdbImportService(
    HttpClient client,
    AppDbContext dbContext,
    ILogger<ImdbImportService> logger
)
{
    private const string DatasetUrl = "https://datasets.imdbws.com/title.ratings.tsv.gz";

    public async Task ImportRatingsAsync(CancellationToken ct = default)
    {
        logger.LogInformation("[IMDb import] Starting import.");

        await using var stream = await client.GetStreamAsync(DatasetUrl, ct);
        await using var gzip = new GZipStream(stream, CompressionMode.Decompress);
        using var reader = new StreamReader(gzip);

        // Header: tconst, averageRating, numVotes
        await reader.ReadLineAsync(ct);

        await using var transaction = await dbContext.Database.BeginTransactionAsync(ct);

        await dbContext.Database.ExecuteSqlRawAsync("""TRUNCATE "ImdbRatings" """, ct);

        // Bulk load with COPY - EF inserts would take minutes for ~1.7M rows.
        var connection = (NpgsqlConnection)dbContext.Database.GetDbConnection();
        var count = 0;

        await using (var writer = await connection.BeginBinaryImportAsync(
                         """COPY "ImdbRatings" ("Id", "Rating", "VoteCount") FROM STDIN (FORMAT BINARY)""",
                         ct
                     ))
        {
            while (await reader.ReadLineAsync(ct) is { } line)
            {
                var columns = line.Split('\t');

                await writer.StartRowAsync(ct);
                await writer.WriteAsync(columns[0], NpgsqlDbType.Text, ct);
                await writer.WriteAsync(double.Parse(columns[1], CultureInfo.InvariantCulture),
                    NpgsqlDbType.Double, ct);
                await writer.WriteAsync(int.Parse(columns[2], CultureInfo.InvariantCulture), NpgsqlDbType.Integer,
                    ct);
                count++;
            }

            await writer.CompleteAsync(ct);
        }

        await transaction.CommitAsync(ct);

        logger.LogInformation("[IMDb import] Imported {Count} ratings.", count);
    }
}
