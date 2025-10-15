import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import useStore from "../store/useStore";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useStore();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const ok = login(username, password);
    if (ok) navigate("/");
    else setError("Неверный логин или пароль");
  }

  return (
    <div className="max-w-md mx-auto card-glow p-6">
      <h2 className="text-2xl font-semibold mb-4 text-amber-300">Авторизация</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input value={username} onChange={(e)=>setUsername(e.target.value)} placeholder="Логин: sigma" className="px-4 py-2 rounded-lg bg-[#0b1220] border border-white/10" />
        <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Пароль: 1488" className="px-4 py-2 rounded-lg bg-[#0b1220] border border-white/10" />
        {error && <div className="text-red-400 text-sm">{error}</div>}
        <button type="submit" className="px-4 py-2 btn-gold rounded-lg font-medium">Войти</button>
      </form>
    </div>
  );
}
