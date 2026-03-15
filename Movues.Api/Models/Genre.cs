using System.ComponentModel.DataAnnotations;

namespace Movues.Api.Models;

public class Genre
{
    public int Id { get; set; }

    [Required] [StringLength(255)] public string Name { get; set; } = null!;

    public bool Movie { get; set; }
    public bool Tv { get; set; }

    public ICollection<Movie> Movies { get; set; } = new List<Movie>();
    public ICollection<TvSeries> TvSeries { get; set; } = new List<TvSeries>();
}