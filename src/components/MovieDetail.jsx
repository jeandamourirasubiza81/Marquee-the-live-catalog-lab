
import { Poster } from "./Poster";

export function MovieDetail({ movie, onClose }) {
  if (!movie) return null;

  const plainSummary = new DOMParser()
    .parseFromString(movie.summary || "", "text/html")
    .body.textContent
    .trim();

  const genres = (movie.genres || []).join(", ");

  return (
    <article className="detail">
      <Poster
        src={movie.imageLarge || movie.image}
        title={movie.title}
      />

      <div>
        <p className="eyebrow">Full record</p>

        <h2>{movie.title}</h2>

        <p className="quiet">
          {movie.year} · {movie.runtime} · {movie.status} · {movie.language}
        </p>

        <p className="quiet">
          {genres || "No genres"} · Rating {movie.rating}
        </p>

        <p className="full-summary">
          {plainSummary || "No description was provided."}
        </p>

        <button
          type="button"
          className="step"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </article>
  );
}
