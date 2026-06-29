using Movues.Api.Data;

namespace Movues.Api.Features.Genres;

public class GenreSeeder(AppDbContext dbContext)
{
    public async Task RunAsync()
    {
        var genres = new List<Genre>
        {
            new() { Id = 28, Name = "Action", Movie = true, Tv = false },
            new() { Id = 10759, Name = "Action & Adventure", Movie = false, Tv = true },
            new() { Id = 12, Name = "Adventure", Movie = true, Tv = false },
            new() { Id = 16, Name = "Animation", Movie = true, Tv = true },
            new() { Id = 35, Name = "Comedy", Movie = true, Tv = true },
            new() { Id = 80, Name = "Crime", Movie = true, Tv = true },
            new() { Id = 99, Name = "Documentary", Movie = true, Tv = true },
            new() { Id = 18, Name = "Drama", Movie = true, Tv = true },
            new() { Id = 10751, Name = "Family", Movie = true, Tv = true },
            new() { Id = 14, Name = "Fantasy", Movie = true, Tv = false },
            new() { Id = 36, Name = "History", Movie = true, Tv = false },
            new() { Id = 27, Name = "Horror", Movie = true, Tv = false },
            new() { Id = 10402, Name = "Music", Movie = true, Tv = false },
            new() { Id = 9648, Name = "Mystery", Movie = true, Tv = true },
            new() { Id = 10763, Name = "News", Movie = false, Tv = true },
            new() { Id = 10762, Name = "Kids", Movie = false, Tv = true },
            new() { Id = 10764, Name = "Reality", Movie = false, Tv = true },
            new() { Id = 10749, Name = "Romance", Movie = true, Tv = false },
            new() { Id = 878, Name = "Science Fiction", Movie = true, Tv = false },
            new() { Id = 10765, Name = "Sci-Fi & Fantasy", Movie = false, Tv = true },
            new() { Id = 10766, Name = "Soap", Movie = false, Tv = true },
            new() { Id = 10767, Name = "Talk", Movie = false, Tv = true },
            new() { Id = 10770, Name = "TV Movie", Movie = true, Tv = false },
            new() { Id = 53, Name = "Thriller", Movie = true, Tv = false },
            new() { Id = 10752, Name = "War", Movie = true, Tv = false },
            new() { Id = 10768, Name = "War & Politics", Movie = false, Tv = true },
            new() { Id = 37, Name = "Western", Movie = true, Tv = true }
        };

        foreach (var genre in genres)
        {
            var existingGenre = await dbContext.Genres.FindAsync(genre.Id);
            if (existingGenre == null)
            {
                dbContext.Genres.Add(genre);
            }
            else
            {
                existingGenre.Name = genre.Name;
                existingGenre.Movie = genre.Movie;
                existingGenre.Tv = genre.Tv;
            }
        }

        await dbContext.SaveChangesAsync();
    }
}