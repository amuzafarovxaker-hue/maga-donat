
import React, { useState } from "react";
import "./styles.css";

const BOT_USERNAME = "magadonatbot";

export default function App() {
  const [game, setGame] = useState("Free Fire");
  const [product, setProduct] = useState("110 Diamonds");
  const [playerId, setPlayerId] = useState("");

  const prices = {
    "110 Diamonds": 8,
    "Weekly Membership": 15.5,
    "Monthly Membership": 57,
    "PUBG UC 60": 12
  };

  const price = prices[product] ?? 0;

  function buy() {
    if (!playerId.trim()) {
      alert("ID-и бозингарро навис!");
      return;
    }

    const message =
      `Салом! Ман фармоиш додан мехоҳам.\n` +
      `Бозӣ: ${game}\n` +
      `Маҳсулот: ${product}\n` +
      `ID бозингар: ${playerId}\n` +
      `Нарх: ${price} сомонӣ`;

    const url =
      `https://t.me/${BOT_USERNAME}?text=${encodeURIComponent(message)}`;

    const tg = window.Telegram?.WebApp;

    if (tg) {
      tg.openTelegramLink(url);
    } else {
      window.location.href = url;
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1>MAGA DONAT 👑</h1>
        <p>PREMIUM GAMING STORE</p>
      </header>

      <main className="content">
        <h2>Фармоиши донат</h2>

        <label>Интихоби бозӣ</label>
        <select
          value={game}
          onChange={(e) => {
            setGame(e.target.value);
            setProduct(
              e.target.value === "PUBG"
                ? "PUBG UC 60"
                : "110 Diamonds"
            );
          }}
        >
          <option>Free Fire</option>
          <option>PUBG</option>
        </select>

        <label>Интихоби маҳсулот</label>
        <select
          value={product}
          onChange={(e) => setProduct(e.target.value)}
        >
          {game === "Free Fire" ? (
            <>
              <option>110 Diamonds</option>
              <option>Weekly Membership</option>
              <option>Monthly Membership</option>
            </>
          ) : (
            <option>PUBG UC 60</option>
          )}
        </select>

        <label>ID-и бозингар</label>
        <input
          value={playerId}
          onChange={(e) => setPlayerId(e.target.value)}
          placeholder="ID-и бозингарро навис"
        />

        <div className="price">
          Нарх: {price} сомонӣ
        </div>

        <button onClick={buy}>
          ХАРИДАН 👑
        </button>
      </main>
    </div>
  );
}
