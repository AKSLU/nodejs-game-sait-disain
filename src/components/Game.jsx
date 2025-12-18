import { useParams, useNavigate, Link } from "react-router-dom";

const games = [
  {
    id: "1",
    title: "Pixel Knight",
    description: "Эпический инди-экшен с пиксельной графикой. Побеждай врагов и прокачивай персонажа!",
    image: "https://cdn.mos.cms.futurecdn.net/TdCMyewwLYQ6FmKxoXEdyd-1920-80.jpg",
  },
  {
    id: "2",
    title: "Dark Dungeon",
    description: "Погрузись в тёмные подземелья, сражайся с монстрами и ищи сокровища.",
    image: "https://cdn.mos.cms.futurecdn.net/TdCMyewwLYQ6FmKxoXEdyd-1920-80.jpg",
  },
  {
    id: "3",
    title: "Neon Racer",
    description: "Скоростные гонки в неоновом городе. Обгони всех соперников и стань чемпионом!",
    image: "https://cdn.mos.cms.futurecdn.net/TdCMyewwLYQ6FmKxoXEdyd-1920-80.jpg",
  },
];

export default function Game() {
  const { id } = useParams();
  const navigate = useNavigate();
  const game = games.find(g => g.id === id);

  if (!game) return <p style={{ padding: "40px", color: "white" }}>Игра не найдена</p>;

  const otherGames = games.filter(g => g.id !== id);

  return (
    <div className="game-page">
      {/* Левая основная колонка */}
      <div className="game-main">
        <button className="back-button" onClick={() => navigate(-1)}>← Назад</button>

        <div className="game-card-full">
          <img src={game.image} alt={game.title} className="game-image" />
          <div className="game-info-full">
            <h2>{game.title}</h2>
            <p>{game.description}</p>
            <button className="play-button">Играть</button>
          </div>
        </div>
      </div>

      <aside className="game-sidebar">
        <h3>Другие игры</h3>
        {otherGames.map(g => (
          <Link key={g.id} to={`/game/${g.id}`} className="sidebar-game-card">
            <img src={g.image} alt={g.title} />
            <span>{g.title}</span>
          </Link>
        ))}
      </aside>
    </div>
  );
}
