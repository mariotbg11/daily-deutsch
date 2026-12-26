import { useState } from "react";
import "./App.css";

const words = [
  {
    article: "der",
    word: "Alltag",
    meaning: "kehidupan sehari-hari",
    example: "Mein Alltag ist ruhig.",
  },
  {
    article: "die",
    word: "Ausbildung",
    meaning: "pelatihan kerja",
    example: "Ich möchte eine Ausbildung machen.",
  },
  {
    article: "das",
    word: "Ziel",
    meaning: "tujuan",
    example: "Mein Ziel ist klar.",
  },
  {
    article: "der",
    word: "Mut",
    meaning: "keberanian",
    example: "Ich habe Mut.",
  },
  {
    article: "die",
    word: "Zukunft",
    meaning: "masa depan",
    example: "Ich denke an meine Zukunft.",
  },
  {
    article: "der",
    word: "Heiligabend",
    meaning: "malam Natal",
    example: "Heute ist Heiligabend.",
  },
  {
    article: "der",
    word: "Weihnachtsbaum",
    meaning: "pohon Natal",
    example: "Der Weihnachtsbaum steht im Wohnzimmer.",
  },
  {
    article: "das",
    word: "Geschenk",
    meaning: "hadiah",
    example: "Ich habe ein kleines Geschenk für dich.",
  },
  {
    article: "die",
    word: "Kerze",
    meaning: "lilin",
    example: "Die Kerze brennt ruhig.",
  },
  {
    article: "der",
    word: "Wunsch",
    meaning: "harapan",
    example: "Ich habe einen Wunsch für das neue Jahr.",
  },
];

const filters = ["Semua", "der", "die", "das"];

function App() {
  const [filter, setFilter] = useState("Semua");

  const visibleWords =
    filter === "Semua"
      ? words
      : words.filter((item) => item.article === filter);

  return (
    <main className="page">
      <header className="header">
        <h1>Daily Deutsch</h1>
        <p>Wortschatz harian: {words.length} kata terkumpul</p>
      </header>

      <div className="filters">
        {filters.map((name) => (
          <button
            key={name}
            className={`filter-btn filter-${name} ${filter === name ? "active" : ""}`}
            onClick={() => setFilter(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <section className="grid">
        {visibleWords.map((item) => (
          <article className="card" key={item.word}>
            <span className={`badge badge-${item.article}`}>
              {item.article}
            </span>
            <h2>
              {item.article} {item.word}
            </h2>
            <p className="meaning">{item.meaning}</p>
            <p className="example">{item.example}</p>
          </article>
        ))}
      </section>
    </main>
  );
}

export default App;
