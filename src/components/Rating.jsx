// Props: small reusable display component
function Rating({ value }) {
  return <span className="rating">★ {value.toFixed(1)}</span>;
}

export default Rating;
