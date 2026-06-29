using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Movues.Api.Features.Genres;

namespace Movues.Api.Features.TvSeries;

[Table("TvSeries")]
public class TvShow
{
    public int Id { get; set; }

    [Required] [StringLength(255)] public string Name { get; set; } = null!;

    [Required] [StringLength(255)] public string PosterPath { get; set; } = null!;

    public int Popularity { get; set; }
    public int VoteAverage { get; set; }
    public int VoteCount { get; set; }

    public DateOnly ReleaseDate { get; set; }

    public ICollection<Genre> Genres { get; set; } = new List<Genre>();
}