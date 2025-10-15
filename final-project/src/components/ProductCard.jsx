import React from "react";
import { Link } from "react-router-dom";
import useStore from "../store/useStore";

export default function ProductCard({ product, onDelete, onEdit }) {
  const { addToCart } = useStore();

  return (
    <div className="card-glow flex flex-col overflow-hidden">
      <Link to={`/product/${product.id}`} className="flex-1 p-6 flex flex-col items-center text-center gap-4">
        <div className="w-full h-44 flex items-center justify-center">
          <img src={product.image} alt={product.title} className="max-h-40 object-contain" />
        </div>
        <h3 className="font-semibold text-gray-100 line-clamp-2">{product.title}</h3>
      </Link>
      <div className="px-6 pb-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-amber-400 font-bold text-lg">${product.price}</span>
          <div className="flex items-center gap-3 text-gray-400">
            <button onClick={() => onEdit(product)} className="hover:text-amber-300 transition">✏️</button>
            <button onClick={() => onDelete(product.id)} className="hover:text-red-400 transition">🗑️</button>
          </div>
        </div>
        <button onClick={() => addToCart(product)} className="w-full py-3 rounded-lg btn-gold font-medium hover:opacity-95 transition">В корзину</button>
      </div>
    </div>
  );
}
