import React from "react";

export default function About() {
  return (
    <div className="card-glow p-6">
      <h2 className="text-2xl font-semibold" style={{color:'#f3efe6'}}>О проекте</h2>
      <p className="text-gray-300 mt-4 max-w-2xl">Учебный проект — демонстрация навыков работы с React, Zustand, маршрутизацией и адаптивной версткой. Реализованы: загрузка товаров с публичного API, CRUD, поиск и фильтрация, корзина и аккуратный премиум-дизайн.</p>
    </div>
  );
}
