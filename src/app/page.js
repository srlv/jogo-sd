"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [name, setName] = useState("");
  const [players, setPlayers] = useState([]);
  const [bomb, setBomb] = useState("");

  async function join() {
    const finalName = "lb-" + name;

    await fetch("/api/join", {
      method: "POST",
      body: JSON.stringify({ name: finalName })
    });
  }

  async function pass() {
    await fetch("/api/pass", { method: "POST" });
  }

  async function update() {
    const res = await fetch("/api/state");
    const data = await res.json();

    setPlayers(data.players);
    setBomb(data.bombHolder);
  }

  useEffect(() => {
    const interval = setInterval(update, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h1>💣 Passa a Bomba</h1>

      <input
        placeholder="Seu nome"
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={join}>Entrar</button>

      <h2>Jogadores: {players.join(", ")}</h2>
      <h3>Bomba com: {bomb}</h3>

      <button onClick={pass}>Passar bomba</button>
    </div>
  );
}