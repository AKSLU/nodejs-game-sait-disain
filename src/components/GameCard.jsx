import { Link } from "react-router-dom";

export default function GameCard({ id, title, image, genre }) {
  return (
    <Link to={`/game/${id}`} className="game-card">
      <img src={image} alt={title} />
      <div className="game-info">
        <h3>{title}</h3>
        <span>{genre}</span>
      </div>
    </Link>
  );
}
