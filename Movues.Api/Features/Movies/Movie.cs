using System.ComponentModel.DataAnnotations;
using Movues.Api.Features.Genres;

namespace Movues.Api.Features.Movies;

public class Movie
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