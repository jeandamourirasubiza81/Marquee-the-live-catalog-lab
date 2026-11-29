
import { useEffect, useState } from "react";

export function EditDialog({ movie, onClose, setMovies, setError }) {
  const [draft, setDraft] = useState({
    title: "",
    rating: "",
    summary: "",
  });

  useEffect(() => {
    if (!movie) return;

    const plainSummary = new DOMParser()
      .parseFromString(movie.summary || "", "text/html")
      .body.textContent.trim();

    setDraft({
      title: movie.title || "",
      rating: String(movie.rating ?? ""),
      summary: plainSummary,
    });
  }, [movie]);

  if (!movie) return null;

  function updateField(event) {
    const { name, value } = event.target;

    setDraft((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function saveMovie(event) {
    event.preventDefault();

    // Validate title
    if (!draft.title.trim()) {
      setError("Show title is required.");
      return;
    }

    // Validate rating
    const rating =
      draft.rating.trim() === "" ? 0 : Number(draft.rating);

    if (!Number.isFinite(rating) || rating < 0 || rating > 10) {
      setError("Rating must be between 0 and 10.");
      return;
    }

    // Create updated show
    const updatedMovie = {
      ...movie,
      title: draft.title.trim(),
      rating,
      summary: draft.summary.trim(),
    };

    // Update only the selected show
    setMovies((currentMovies) =>
      currentMovies.map((item) =>
        item.id === movie.id ? updatedMovie : item
      )
    );

    // Clear error and close dialog
    setError("");
    onClose();
  }

  return (
    <div
      className="dialog-back"
      role="presentation"
      onClick={onClose}
    >
      <form
        className="dialog"
        role="dialog"
        aria-label="Edit show"
        onClick={(event) => event.stopPropagation()}
        onSubmit={saveMovie}
      >
        <p className="eyebrow">Update</p>

        <h2>{movie.title}</h2>

        <label>
          Title
          <input
            name="title"
            value={draft.title}
            onChange={updateField}
            required
          />
        </label>

        <label>
          Rating
          <input
            name="rating"
            type="number"
            min="0"
            max="10"
            step="0.1"
            value={draft.rating}
            onChange={updateField}
          />
        </label>

        <label>
          Description
          <textarea
            name="summary"
            value={draft.summary}
            onChange={updateField}
            rows="4"
          />
        </label>

        <div className="dialog-actions">
          <button className="primary" type="submit">
            Save
          </button>

          <button type="button" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
