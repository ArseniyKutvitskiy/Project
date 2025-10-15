import create from "zustand";
import axios from "axios";

const FAKE_API = "https://fakestoreapi.com/products";

const useStore = create((set, get) => ({
  products: [],
  loading: false,
  error: null,
  categories: [],
  query: "",
  category: "all",
  cart: JSON.parse(localStorage.getItem("cart") || "[]"),

  fetchProducts: async () => {
    set({ loading: true, error: null });
    try {
      const res = await axios.get(FAKE_API);
      set({ products: res.data, loading: false });
      const cat = Array.from(new Set(res.data.map((p) => p.category)));
      set({ categories: ["all", ...cat] });
    } catch (err) {
      set({ error: err.message || "Ошибка загрузки", loading: false });
    }
  },

  getProductById: (id) => get().products.find((p) => Number(p.id) === Number(id)),

  addProduct: (product) => {
    const id = Date.now();
    const newProduct = { ...product, id, image: product.image || "https://via.placeholder.com/200x200" };
    set((state) => ({ products: [newProduct, ...state.products] }));
  },

  editProduct: (id, updates) => {
    set((state) => ({
      products: state.products.map((p) => (Number(p.id) === Number(id) ? { ...p, ...updates } : p)),
    }));
  },

  deleteProduct: (id) => {
    set((state) => ({ products: state.products.filter((p) => Number(p.id) !== Number(id)) }));
  },

  setQuery: (q) => set({ query: q }),
  setCategory: (c) => set({ category: c }),

  saveCart: (cart) => {
    localStorage.setItem("cart", JSON.stringify(cart));
    set({ cart });
  },

  addToCart: (product) => {
    const cart = get().cart;
    const existing = cart.find((item) => item.id === product.id);
    let updated;
    if (existing) {
      updated = cart.map((item) =>
        item.id === product.id ? { ...item, qty: item.qty + 1 } : item
      );
    } else {
      updated = [...cart, { ...product, qty: 1 }];
    }
    get().saveCart(updated);
  },

  removeFromCart: (id) => {
    const updated = get().cart.filter((i) => i.id !== id);
    get().saveCart(updated);
  },

  changeQty: (id, qty) => {
    const updated = get().cart.map((i) =>
      i.id === id ? { ...i, qty: Math.max(1, qty) } : i
    );
    get().saveCart(updated);
  },

  clearCart: () => {
    get().saveCart([]);
  },

  totalPrice: () => get().cart.reduce((sum, i) => sum + i.price * i.qty, 0),
  totalCount: () => get().cart.reduce((sum, i) => sum + i.qty, 0),
}));

export default useStore;
