import React from "react";
import { Link, NavLink } from "react-router-dom";
import useStore from "../store/useStore";

export default function Header() {
  const { totalCount, user, logout, toggleTheme, theme } = useStore();

  return (
    <header className="sticky top-0 z-40 bg-white/10 backdrop-blur border-b border-white/10 dark:bg-black/20">
      <div className="container-max flex items-center justify-between py-4">
        <Link to="/" className="text-2xl font-bold text-amber-400">MyShop</Link>
        <nav className="flex items-center gap-6 text-gray-200">
          <NavLink to="/" end className={({isActive}) => isActive ? "text-amber-300" : "hover:text-amber-300"}>Главная</NavLink>
          <NavLink to="/catalog" className={({isActive}) => isActive ? "text-amber-300" : "hover:text-amber-300"}>Каталог</NavLink>
          <NavLink to="/about" className={({isActive}) => isActive ? "text-amber-300" : "hover:text-amber-300"}>О нас</NavLink>
          <Link to="/cart" className="relative hover:text-amber-300">🛍️
            {totalCount() > 0 && (
              <span className="absolute -top-2 -right-3 bg-amber-400 text-black text-xs px-1.5 py-0.5 rounded-full">
                {totalCount()}
              </span>
            )}
          </Link>
          <button onClick={toggleTheme} className="text-xl hover:text-amber-300">
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
          {user ? (
            <button onClick={logout} className="text-sm text-gray-300 hover:text-red-400">Выйти</button>
          ) : (
            <Link to="/login" className="text-sm hover:text-amber-300">Войти</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
