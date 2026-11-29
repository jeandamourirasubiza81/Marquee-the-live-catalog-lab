/*export function Poster({ src, title }) {
  if (!src) {
    return <span className="poster poster-empty">{title.slice(0, 1)}</span>;
  }

  return <img className="poster" src={src} alt="" />;
}*/


import { useState } from "react";

export function Poster({ src, title }) {
  const [imageError, setImageError] = useState(false);

  const firstLetter = title?.trim()?.charAt(0).toUpperCase() || "?";

  if (!src || imageError) {
    return (
      <span className="poster poster-empty">
        {firstLetter}
      </span>
    );
  }

  return (
    <img
      className="poster"
      src={src}
      alt={`${title || "Show"} poster`}
      onError={() => setImageError(true)}
    />
  );
}

