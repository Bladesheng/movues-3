using Movues.Api.Features.Genres;
using Movues.Api.Features.Imdb;
using Movues.Api.Features.Movies;
using Movues.Api.Features.TvSeries;

namespace Movues.Api.Data;

using Microsoft.EntityFrameworkCore;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public virtual DbSet<Genre> Genres { get; set; }

    public virtual DbSet<Movie> Movies { get; set; }

    public virtual DbSet<TvShow> TvSeries { get; set; }

    public virtual DbSet<ImdbRating> ImdbRatings { get; set; }
}