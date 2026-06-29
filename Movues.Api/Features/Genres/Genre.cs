using System.ComponentModel.DataAnnotations;
using Movues.Api.Features.Movies;
using Movues.Api.Features.TvSeries;

namespace Movues.Api.Features.Genres;

public class Genre
{
    public int Id { get; set; }

    [Required] [StringLength(255)] public string Name { get; set; } = null!;

    public bool Movie { get; set; }
    public bool Tv { get; set; }

    public ICollection<Movie> Movies { get; set; } = new List<Movie>();
    public ICollection<TvShow> TvSeries { get; set; } = new List<TvShow>();
}