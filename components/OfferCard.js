// Reusable pricing / offer card.
// Props: name, price, note, features (array), popular (bool)
export default function OfferCard({ name, price, note, features = [], popular = false }) {
  return (
    <div className={`offer-card${popular ? " offer-card-popular" : ""}`}>
      {popular ? <span className="offer-tag">Most popular</span> : null}
      <h3>{name}</h3>
      <p className="offer-price">
        {price} <span className="offer-note">{note}</span>
      </p>
      <ul className="offer-features">
        {features.map((f, i) => (
          <li key={i}>{f}</li>
        ))}
      </ul>
    </div>
  );
}
