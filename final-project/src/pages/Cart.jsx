import React from "react";
import useStore from "../store/useStore";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, changeQty, clearCart, totalPrice } = useStore();

  if (cart.length === 0) return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <img src="https://cdn-icons-png.flaticon.com/512/1170/1170678.png" alt="empty" className="w-32 h-32 mb-6 opacity-80" />
      <h2 className="text-2xl font-semibold mb-2">Корзина пуста</h2>
      <p className="text-gray-400 mb-6">Добавьте товары в корзину, чтобы оформить заказ</p>
      <Link to="/catalog" className="px-6 py-3 btn-gold rounded-lg font-medium">Перейти в каталог</Link>
    </div>
  );

  return (
    <div className="card-glow p-6">
      <h2 className="text-2xl font-semibold mb-6" style={{color:'#f3efe6'}}>Моя корзина</h2>
      <div className="space-y-4">
        {cart.map((item) => (
          <div key={item.id} className="flex items-center justify-between border border-white/5 rounded-lg p-4">
            <div className="flex items-center gap-4">
              <img src={item.image} alt={item.title} className="w-20 h-20 object-contain bg-[#0b1320] rounded-md p-2" />
              <div className="max-w-md">
                <h3 className="font-semibold text-gray-100 truncate">{item.title}</h3>
                <p className="text-gray-400 mt-1">${item.price}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <input type="number" value={item.qty} min="1" onChange={(e)=>changeQty(item.id, Number(e.target.value))} className="w-20 text-center px-2 py-2 rounded-lg bg-[#0b1220] border border-white/5" />
              <button onClick={()=>removeFromCart(item.id)} className="text-red-400 text-lg">✕</button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t pt-6">
        <div>
          <div className="text-gray-400">Итого</div>
          <div className="text-2xl font-bold text-amber-300">${totalPrice().toFixed(2)}</div>
        </div>
        <div className="flex gap-4">
          <button onClick={clearCart} className="px-5 py-2 border rounded-lg">Очистить</button>
          <button className="px-6 py-2 btn-gold rounded-lg font-medium">Оформить заказ</button>
        </div>
      </div>

      <div className="mt-8 text-center">
        <Link to="/catalog" className="inline-block px-6 py-3 border border-white/6 rounded-lg text-gray-300">← Продолжить покупки</Link>
      </div>
    </div>
  );
}
