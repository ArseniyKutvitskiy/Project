import React from "react";
import { useParams, Link } from "react-router-dom";
import useStore from "../store/useStore";

export default function ProductDetail() {
  const { id } = useParams();
  const { getProductById, addToCart } = useStore();
  const product = getProductById(id);

  if (!product) return (
    <div className="text-center py-20">
      <h3 className="text-xl">Товар не найден</h3>
      <Link to="/catalog" className="inline-block mt-4 px-4 py-2 btn-gold rounded-lg">Вернуться</Link>
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="card-glow p-6 flex items-center justify-center">
        <img src={product.image} alt={product.title} className="max-h-96 object-contain" />
      </div>
      <div className="flex flex-col gap-4">
        <h2 className="text-3xl font-semibold" style={{color:'#f3efe6'}}>{product.title}</h2>
        <p className="text-gray-400">{product.category}</p>
        <div className="text-2xl font-bold text-amber-300">${product.price}</div>
        <p className="text-gray-300 leading-relaxed">{product.description}</p>
        <div className="mt-6 flex gap-4">
          <button onClick={() => addToCart(product)} className="px-6 py-3 btn-gold rounded-lg font-medium">В корзину</button>
          <Link to="/catalog" className="px-6 py-3 border border-white/6 rounded-lg text-gray-300">Назад</Link>
        </div>
      </div>
    </div>
  );
}
