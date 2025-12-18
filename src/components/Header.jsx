import { Link } from "react-router-dom";

export default function Header() { 
  return (
    <header className="header">
      <div className="header-left">
        <Link to="/" className="logo">
          Game<span>PLAY</span>
        </Link>

        <nav className="nav">
          <Link to="/">Все</Link>
          <Link to="/">🔥 Популярные</Link>
          <Link to="/">🆕 Новые</Link>
          <Link to="/">👾 Экшен</Link>
          <Link to="/">💀 Хоррор</Link>
        </nav>
      </div>

      <input className="search" placeholder="Поиск игр..." />
    </header>
  );
}
