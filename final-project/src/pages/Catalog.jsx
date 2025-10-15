import React, { useEffect, useState } from "react";
import useStore from "../store/useStore";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import ProductForm from "../components/ProductForm";

export default function Catalog() {
  const { products, fetchProducts, loading, error, deleteProduct, addProduct, editProduct, query, category } = useStore();
  const [editing, setEditing] = useState(null);
  const [formOpen, setFormOpen] = useState(false);

  useEffect(() => {
    if (products.length === 0) fetchProducts();
  }, []);

  function handleDelete(id) {
    if (confirm("Удалить товар?")) deleteProduct(id);
  }

  function handleEdit(product) {
    setEditing(product);
    setFormOpen(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleSubmitForm(payload) {
    if (editing) editProduct(editing.id, payload);
    else addProduct(payload);
    setEditing(null);
    setFormOpen(false);
  }

  function filtered() {
    let list = products;
    if (category && category !== "all") list = list.filter((p) => p.category === category);
    if (query) {
      const q = query.toLowerCase();
      list = list.filter((p) => (p.title + " " + p.description).toLowerCase().includes(q));
    }
    return list;
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between flex-wrap gap-4">
        <h2 className="text-3xl font-semibold" style={{color:'#f3efe6'}}>Каталог</h2>
        <button onClick={() => { setFormOpen((s)=>!s); setEditing(null); }} className="px-5 py-2 btn-gold rounded-lg font-medium">{formOpen ? "Закрыть" : "Добавить товар"}</button>
      </div>

      {formOpen && <div className="mb-8"><ProductForm initial={editing || {}} onSubmit={handleSubmitForm} onCancel={() => { setFormOpen(false); setEditing(null); }} /></div>}

      <SearchBar />

      {loading && <div className="text-center text-gray-400 mt-10">Загрузка...</div>}
      {error && <div className="text-center text-red-500 mt-10">{error}</div>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {filtered().map((p) => <ProductCard key={p.id} product={p} onDelete={handleDelete} onEdit={handleEdit} />)}
      </div>

      {filtered().length === 0 && !loading && <div className="text-center mt-10 text-gray-400">Товары не найдены</div>}
    </div>
  );
}
