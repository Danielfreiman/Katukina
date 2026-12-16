export function CardRating({
  rating,
  count,
}: {
  rating: number;
  count: number;
}) {
  if (!count) return null;
  const score =
    Number.isFinite(rating) && count ? Math.max(0, Math.min(5, rating)) : 0;
  const label = count
    ? `${score.toFixed(1)} out of 5 from ${count} reviews`
    : "No reviews yet";
  return (
    <div className="card-review" role="img" aria-label={label} title={label}>
      <span className="card-stars" aria-hidden="true">
        ☆☆☆☆☆<span style={{ width: `${score * 20}%` }}>★★★★★</span>
      </span>
      <span aria-hidden="true">
        {count ? `${score.toFixed(1)} (${count})` : "No reviews yet"}
      </span>
    </div>
  );
}
