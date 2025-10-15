import React from "react";
import { Link, NavLink } from "react-router-dom";
import useStore from "../store/useStore";

export default function Header() {
  const { totalCount } = useStore();

  return (
    <header className="sticky top-0 z-40 bg-transparent backdrop-blur-sm py-4">
      <div className="container-max flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{background:'linear-gradient(135deg,#0b1220, #1b2530)'}}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 3h3l1.6 8.6a2 2 0 0 0 2 1.4h7.8a2 2 0 0 0 2-1.7L21 6H6" stroke="#D4AF37" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <span className="text-xl font-bold tracking-tight" style={{color:'#f3efe6'}}>MyShop</span>
        </Link>

        <nav className="flex items-center gap-8">
          <NavLink to="/" end className={({isActive}) => isActive ? "text-amber-300 font-semibold" : "text-gray-300 hover:text-amber-300 transition"}>Главная</NavLink>
          <NavLink to="/catalog" className={({isActive}) => isActive ? "text-amber-300 font-semibold" : "text-gray-300 hover:text-amber-300 transition"}>Каталог</NavLink>
          <NavLink to="/about" className={({isActive}) => isActive ? "text-amber-300 font-semibold" : "text-gray-300 hover:text-amber-300 transition"}>О нас</NavLink>
          <Link to="/cart" className="relative text-gray-300 hover:text-amber-300 transition text-lg">
            🛍️
            {totalCount() > 0 && <span className="absolute -top-2 -right-3 bg-amber-500 text-black text-xs px-1.5 py-0.5 rounded-full">{totalCount()}</span>}
          </Link>
        </nav>
      </div>
    </header>
  );
}
