export const Card = ({ card, isFlipped, isMatched, onClick }) => {
  return (
    <div
      className={`card ${isFlipped ? "flipped" : ""} ${
        isMatched ? "matched" : ""
      }`}
      onClick={onClick}
    >
      <div className="card-front">❓</div>
      <div className="card-back">{card}</div>
    </div>
  );
};