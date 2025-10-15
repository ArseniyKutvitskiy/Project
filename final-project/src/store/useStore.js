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
  user: JSON.parse(localStorage.getItem("user") || "null"),
  theme: localStorage.getItem("theme") || "dark",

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

  addProduct: (p) => {
    const id = Date.now();
    const newProduct = { ...p, id, image: p.image || "https://via.placeholder.com/200" };
    set((s) => ({ products: [newProduct, ...s.products] }));
  },

  editProduct: (id, u) =>
    set((s) => ({
      products: s.products.map((p) => (p.id === id ? { ...p, ...u } : p)),
    })),

  deleteProduct: (id) =>
    set((s) => ({ products: s.products.filter((p) => p.id !== id) })),

  setQuery: (q) => set({ query: q }),
  setCategory: (c) => set({ category: c }),

  saveCart: (cart) => {
    localStorage.setItem("cart", JSON.stringify(cart));
    set({ cart });
  },
  addToCart: (p) => {
    const cart = get().cart;
    const ex = cart.find((i) => i.id === p.id);
    const updated = ex
      ? cart.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i))
      : [...cart, { ...p, qty: 1 }];
    get().saveCart(updated);
  },
  removeFromCart: (id) => {
    const updated = get().cart.filter((i) => i.id !== id);
    get().saveCart(updated);
  },
  changeQty: (id, q) => {
    const updated = get().cart.map((i) => (i.id === id ? { ...i, qty: Math.max(1, q) } : i));
    get().saveCart(updated);
  },
  clearCart: () => get().saveCart([]),

  totalPrice: () => get().cart.reduce((s, i) => s + i.price * i.qty, 0),
  totalCount: () => get().cart.reduce((s, i) => s + i.qty, 0),

  toggleTheme: () => {
    const next = get().theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
    set({ theme: next });
  },

  login: (username, password) => {
    if (username === "sigma" && password === "1488") {
      const user = { name: "Admin" };
      localStorage.setItem("user", JSON.stringify(user));
      set({ user });
      return true;
    }
    return false;
  },

  logout: () => {
    localStorage.removeItem("user");
    set({ user: null });
  },
}));

export default useStore;
