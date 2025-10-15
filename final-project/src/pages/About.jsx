import React from "react";

export default function About() {
  return (
    <div className="card-glow p-6">
      <h2 className="text-2xl font-semibold mb-4 text-amber-300">О нас</h2>
      <p className="text-gray-300 mb-6">
        MyShop — учебный интернет-магазин, созданный для демонстрации работы с React, Zustand, Tailwind и локальным хранением данных. Ниже представлена карта нашего условного офиса.
      </p>
      <div className="w-full h-80 rounded-xl overflow-hidden border border-white/5">
        <iframe
          title="map"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d699947.0557689643!2d71.249266!3d51.127889!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x424585b9b3b6cba7%3A0x3f03b71a7e36773a!2z0JDQvdGC0YDQvtC_0L7Qu9Cw0Y8!5e0!3m2!1sru!2skz!4v1700000000000"
        ></iframe>
      </div>
    </div>
  );
}
