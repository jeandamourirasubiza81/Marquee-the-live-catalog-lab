export function PaginationBar({ page, pageCount, onPage }) {
  const total = Math.max(pageCount, 1);

  const getVisiblePages = () => {
    if (total <= 5) {
      return Array.from({ length: total }, (_, index) => index + 1);
    }

    if (page <= 3) {
      return [1, 2, 3, "...", total];
    }

    if (page >= total - 2) {
      return [1, "...", total - 2, total - 1, total];
    }

    return [1, "...", page, "...", total];
  };

  const visiblePages = getVisiblePages();

  return (
    <nav className="pager" aria-label="Pages">
      <button
        type="button"
        className="step"
        onClick={() => onPage(page - 1)}
        disabled={page <= 1}
      >
        Previous
      </button>

      {visiblePages.map((item, index) =>
        item === "..." ? (
          <span key={`dots-${index}`} className="dots">
            ...
          </span>
        ) : (
          <button
            key={item}
            type="button"
            className={item === page ? "step is-on" : "step"}
            onClick={() => onPage(item)}
          >
            {item}
          </button>
        )
      )}

      <button
        type="button"
        className="step"
        onClick={() => onPage(page + 1)}
        disabled={page >= total}
      >
        Next
      </button>
    </nav>
  );
}