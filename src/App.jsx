import { useState, useEffect } from "react";
import "./App.css";

const initialWords = [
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
  const [words, setWords] = useState(() => {
    const saved = localStorage.getItem("daily-deutsch-words");
    return saved ? JSON.parse(saved) : initialWords;
  });

  const [form, setForm] = useState({
    article: "der",
    word: "",
    meaning: "",
    example: "",
  });
  const [filter, setFilter] = useState("Semua");
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("daily-deutsch-words", JSON.stringify(words));
  }, [words]);

  const visibleWords = words
    .filter((item) => filter === "Semua" || item.article === filter)
    .filter((item) =>
      (item.word + " " + item.meaning)
        .toLowerCase()
        .includes(search.toLowerCase()),
    );

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.word.trim() || !form.meaning.trim()) return;
    setWords([form, ...words]);
    setForm({ article: "der", word: "", meaning: "", example: "" });
    setFilter("Semua");
  }

  function handleDelete(itemToDelete) {
    setWords(words.filter((item) => item !== itemToDelete));
  }

  return (
    <main className="page">
      <header className="header">
        <h1>Daily Deutsch</h1>
        <p>Wortschatz harian: {words.length} kata terkumpul</p>
      </header>

      <form className="add-form" onSubmit={handleSubmit}>
        <select
          value={form.article}
          onChange={(e) => setForm({ ...form, article: e.target.value })}
        >
          <option value="der">der</option>
          <option value="die">die</option>
          <option value="das">das</option>
        </select>
        <input
          placeholder="Kata Jerman, mis. Fortschritt"
          value={form.word}
          onChange={(e) => setForm({ ...form, word: e.target.value })}
        />
        <input
          placeholder="Arti Indonesia"
          value={form.meaning}
          onChange={(e) => setForm({ ...form, meaning: e.target.value })}
        />
        <input
          placeholder="Contoh kalimat (boleh kosong)"
          value={form.example}
          onChange={(e) => setForm({ ...form, example: e.target.value })}
        />
        <button type="submit">+ Tambah kata</button>
      </form>

      <div className="search-box">
        <input
          placeholder="Cari kata atau arti, mis. Buch atau buku"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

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
        {visibleWords.map((item, index) => (
          <article className="card" key={`${item.word}-${index}`}>
            <button
              className="delete-btn"
              onClick={() => handleDelete(item)}
              title="Hapus kata ini"
            >
              ×
            </button>
            <span className={`badge badge-${item.article}`}>
              {item.article}
            </span>
            <h2>{item.word}</h2>
            <p className="meaning">{item.meaning}</p>
            {item.example && <p className="example">“{item.example}”</p>}
          </article>
        ))}
      </section>
    </main>
  );
}

export default App;
