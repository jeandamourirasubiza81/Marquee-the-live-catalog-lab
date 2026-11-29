/*export function loadCatalog() {
  return [];
}*/

export async function loadCatalog() {
  const response = await fetch("https://api.tvmaze.com/shows");

  if (!response.ok) {
    throw new Error("Failed to load shows from TVMaze");
  }

  const shows = await response.json();

  return shows.slice(0, 100).map((show) => ({
    id: show.id,
    title: show.name,
    year: show.premiered
      ? show.premiered.split("-")[0]
      : "Unknown",
    genres: show.genres || [],
    rating: show.rating?.average ?? 0,
    image: show.image?.medium || "",
    imageLarge: show.image?.original || "",
    summary: show.summary || "No description available",
    runtime: show.runtime
      ? `${show.runtime} min`
      : "Unknown",
    status: show.status || "Unknown",
    language: show.language || "Unknown",
  }));
}


