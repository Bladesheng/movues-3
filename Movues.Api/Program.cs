using System.Net;
using System.Net.Http.Headers;
using Microsoft.EntityFrameworkCore;
using Movues.Api.Data;
using Movues.Api.Features.Csfd;
using Movues.Api.Features.Genres;
using Movues.Api.Features.Imdb;
using Movues.Api.Features.Tmdb;

var builder = WebApplication.CreateBuilder(args);

var connectionString = builder.Configuration.GetConnectionString("PostgresConnection") ??
                       throw new InvalidOperationException(
                           "`PostgresConnection` connection string not found");

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(connectionString)
);

builder.Services.AddMemoryCache();

builder.Services.AddControllers();

builder.Services.AddHostedService<TmdbImportService>();

builder.Services.AddHttpClient<TmdbService>(client =>
{
    client.BaseAddress = new Uri("https://api.themoviedb.org/3/");
    client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue(
        "Bearer",
        builder.Configuration.GetSection("TmdbApiKey").Value
    );
});

builder.Services.AddHttpClient<ImdbImportService>();

builder.Services.AddScoped<CsfdService>();
builder.Services.AddHttpClient<CsfdService>()
    .ConfigurePrimaryHttpMessageHandler(() => new HttpClientHandler
    {
        AutomaticDecompression = DecompressionMethods.GZip |
                                 DecompressionMethods.Brotli |
                                 DecompressionMethods.Deflate
    });

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy
            .AllowAnyOrigin()
            .AllowAnyMethod()
            .AllowAnyHeader();
    });
});

var app = builder.Build();

app.UseHttpsRedirection();

app.UseCors();

app.UseAuthorization();

app.MapControllers();

using (var scope = app.Services.CreateScope())
{
    var dbContext = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    await dbContext.Database.MigrateAsync();
    await new GenreSeeder(dbContext).RunAsync();
}

app.Run();