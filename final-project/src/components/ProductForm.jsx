import React, { useState, useEffect } from "react";

export default function ProductForm({ initial = {}, onSubmit, onCancel }) {
  const [title, setTitle] = useState(initial.title || "");
  const [price, setPrice] = useState(initial.price || "");
  const [description, setDescription] = useState(initial.description || "");
  const [category, setCategory] = useState(initial.category || "");
  const [image, setImage] = useState(initial.image || "");

  useEffect(() => {
    setTitle(initial.title || "");
    setPrice(initial.price || "");
    setDescription(initial.description || "");
    setCategory(initial.category || "");
    setImage(initial.image || "");
  }, [initial]);

  function submit(e) {
    e.preventDefault();
    if (!title || !price) return;
    onSubmit({ title, price: Number(price), description, category, image });
  }

  return (
    <form onSubmit={submit} className="card-glow p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="Название" className="px-4 py-3 rounded-lg bg-[#0b1220] border border-white/5" />
        <input value={price} onChange={(e)=>setPrice(e.target.value)} placeholder="Цена" type="number" className="px-4 py-3 rounded-lg bg-[#0b1220] border border-white/5" />
        <input value={category} onChange={(e)=>setCategory(e.target.value)} placeholder="Категория" className="px-4 py-3 rounded-lg bg-[#0b1220] border border-white/5" />
        <input value={image} onChange={(e)=>setImage(e.target.value)} placeholder="Ссылка на изображение" className="px-4 py-3 rounded-lg bg-[#0b1220] border border-white/5" />
      </div>
      <textarea value={description} onChange={(e)=>setDescription(e.target.value)} placeholder="Описание" className="w-full mt-4 px-4 py-3 rounded-lg bg-[#0b1220] border border-white/5" />
      <div className="mt-4 flex justify-end gap-3">
        <button type="button" onClick={onCancel} className="px-4 py-2 rounded-lg border border-white/5">Отмена</button>
        <button type="submit" className="px-4 py-2 rounded-lg btn-gold">Сохранить</button>
      </div>
    </form>
  );
}
