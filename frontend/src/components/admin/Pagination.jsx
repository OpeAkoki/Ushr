function getPageNumbers(current, total) {
  const delta = 2;
  const range = [];
  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || (i >= current - delta && i <= current + delta)) {
      range.push(i);
    }
  }
  const withDots = [];
  let last = null;
  for (const i of range) {
    if (last !== null && i - last > 1) withDots.push("dots-" + i);
    withDots.push(i);
    last = i;
  }
  return withDots;
}

export function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  const pages = getPageNumbers(page, totalPages);

  return (
    <div className="pagination">
      <div className="pagination-row">
        <button type="button" className="secondary small" disabled={page === 1} onClick={() => onChange(1)}>
          First
        </button>
        <button
          type="button"
          className="secondary small"
          disabled={page === 1}
          onClick={() => onChange(page - 1)}
        >
          Previous
        </button>
        <button
          type="button"
          className="secondary small"
          disabled={page === totalPages}
          onClick={() => onChange(page + 1)}
        >
          Next
        </button>
        <button
          type="button"
          className="secondary small"
          disabled={page === totalPages}
          onClick={() => onChange(totalPages)}
        >
          Last
        </button>
      </div>
      <div className="pagination-numbers">
        {pages.map((p) =>
          typeof p === "string" ? (
            <span key={p} className="pagination-dots">
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              className={`pagination-page ${p === page ? "active" : ""}`}
              onClick={() => onChange(p)}
            >
              {p}
            </button>
          )
        )}
      </div>
    </div>
  );
}
