
export function CategoryStats({ movies }) {
  if (!Array.isArray(movies)) {
    return <p className="quiet">Loading genre counts...</p>;
  }

  const genreCounts = {};

  movies.forEach((movie) => {
    const genres = movie.genres || [];

    genres.forEach((genre) => {
      genreCounts[genre] = (genreCounts[genre] || 0) + 1;
    });
  });

  const sortedGenres = Object.entries(genreCounts).sort(
    (a, b) => a[0].localeCompare(b[0])
  );

  if (sortedGenres.length === 0) {
    return <p className="quiet">No genres available.</p>;
  }

  return (
    <div className="genre-counts">
      <p className="quiet">
        {sortedGenres.map(([genre, count]) => (
          <span key={genre}>
            {genre}: <strong>{count}</strong>
            {" · "}
          </span>
        ))}
      </p>
    </div>
  );
}
