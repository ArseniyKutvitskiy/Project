import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div>
        <h1 className="text-5xl font-extrabold leading-tight" style={{color:'#f7efe6'}}>Качественные товары, премиальный сервис</h1>
        <p className="mt-6 text-gray-300 max-w-xl">MyShop — учебный интернет-магазин с аккуратным дизайном, удобным каталогом, фильтрами и корзиной. Всё сделано на React и Zustand.</p>
        <div className="mt-8 flex gap-4">
          <Link to="/catalog" className="px-6 py-3 btn-gold rounded-lg font-semibold">Перейти в каталог</Link>
          <Link to="/about" className="px-6 py-3 border border-white/6 rounded-lg text-gray-200">О проекте</Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 max-w-sm">
          <div className="p-4 rounded-lg" style={{background:'linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))'}}>
            <h4 className="text-amber-300 font-semibold">Профессионально</h4>
            <p className="text-gray-400 text-sm mt-2">Аккуратная верстка и плавные взаимодействия.</p>
          </div>
          <div className="p-4 rounded-lg" style={{background:'linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))'}}>
            <h4 className="text-amber-300 font-semibold">Удобно</h4>
            <p className="text-gray-400 text-sm mt-2">Поиск, фильтры и корзина работают быстро.</p>
          </div>
        </div>
      </div>

      <div className="card-glow p-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#0b1320] rounded-lg p-4 flex flex-col gap-3">
            <div className="h-28 flex items-center justify-center">
              <img src="https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg" alt="" className="max-h-24 object-contain" />
            </div>
            <div>
              <h4 className="text-gray-100 font-semibold">Пример товара</h4>
              <div className="mt-2 text-amber-300 font-bold">$109.99</div>
            </div>
          </div>
          <div className="bg-[#0b1320] rounded-lg p-4 flex flex-col gap-3">
            <div className="h-28 flex items-center justify-center">
              <img src="https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_.jpg" alt="" className="max-h-24 object-contain" />
            </div>
            <div>
              <h4 className="text-gray-100 font-semibold">Другой продукт</h4>
              <div className="mt-2 text-amber-300 font-bold">$89.00</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
