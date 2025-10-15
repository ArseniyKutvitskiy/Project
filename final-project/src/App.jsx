import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import ProductDetail from "./pages/ProductDetail";
import About from "./pages/About";
import Cart from "./pages/Cart";

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container-max py-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={
            <div className="text-center py-28">
              <h2 className="text-3xl font-semibold mb-4">Страница не найдена</h2>
              <Link to="/" className="inline-block px-6 py-3 btn-gold rounded-lg">На главную</Link>
            </div>
          }/>
        </Routes>
      </main>
      <footer className="text-center py-6 text-gray-400 border-t border-white/5">
        © 2025 MyShop
      </footer>
    </div>
  );
}
