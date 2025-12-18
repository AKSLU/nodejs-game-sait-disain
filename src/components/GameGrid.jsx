import GameCard from "../components/GameCard";

const games = [
  { id: "1", title: "Pixel Knight", genre: "Action", image: "https://cdn.mos.cms.futurecdn.net/TdCMyewwLYQ6FmKxoXEdyd-1920-80.jpg" },
  { id: "2", title: "Dark Dungeon", genre: "Roguelike", image: "https://cdn.mos.cms.futurecdn.net/TdCMyewwLYQ6FmKxoXEdyd-1920-80.jpg" },
  { id: "3", title: "Neon Racer", genre: "Arcade", image: "https://cdn.mos.cms.futurecdn.net/TdCMyewwLYQ6FmKxoXEdyd-1920-80.jpg" },
];

export default function GameGrid() {
  return (
    <section className="container">
      <div className="grid">
        {games.map(game => (
          <GameCard key={game.id} {...game} />
        ))}
      </div>
    </section>
  );
}

