import React, { useEffect } from "react";
import useStore from "../store/useStore";

export default function SearchBar() {
  const { query, setQuery, category, setCategory, categories, fetchProducts } = useStore();

  useEffect(() => {
    if (categories.length === 0) fetchProducts();
  }, []);

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
      <div className="flex-1 flex items-center gap-3">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Поиск по товарам..." className="flex-1 px-4 py-3 rounded-xl bg-[#0b1220] border border-white/5 placeholder:text-gray-500 focus:outline-none" />
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="px-4 py-3 rounded-xl bg-[#0b1220] border border-white/5">
          {categories.map((c)=> <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
    </div>
  );
}
