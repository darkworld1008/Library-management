import React, { useState } from "react";

const categories = [
  "Sociology",
  "Arts",
  "Politics",
  "History",
  "Comics",
  "Malayalam",
  "English",
];

export default function LibraryApp() {
  const [student, setStudent] = useState(null);
  const [form, setForm] = useState({ id: "", name: "" });
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [book, setBook] = useState("");
  const [reminders, setReminders] = useState([]);

  const handleRegister = () => {
    if (form.id && form.name) setStudent(form);
  };

  const handleBookRegister = () => {
    if (book) {
      setReminders([...reminders, { title: book, date: "7 days left" }]);
      setBook("");
    }
  };

  if (!student) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(to top right, #c7d2fe, #fbcfe8, #fef9c3)",
      }}>
        <div style={{
          background: "rgba(255, 255, 255, 0.85)",
          padding: "2rem",
          borderRadius: "1rem",
          boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
          width: "100%",
          maxWidth: "400px",
        }}>
          <h1 style={{ textAlign: "center", fontSize: "1.75rem", marginBottom: "1.5rem", color: "#4338ca" }}>
            📖 College Library
          </h1>
          <input
            placeholder="Student ID"
            value={form.id}
            onChange={(e) => setForm({ ...form, id: e.target.value })}
            style={{
              width: "100%",
              marginBottom: "0.75rem",
              padding: "0.5rem",
              borderRadius: "0.5rem",
              border: "2px solid #c7d2fe",
            }}
          />
          <input
            placeholder="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            style={{
              width: "100%",
              marginBottom: "0.75rem",
              padding: "0.5rem",
              borderRadius: "0.5rem",
              border: "2px solid #c7d2fe",
            }}
          />
          <button
            onClick={handleRegister}
            style={{
              width: "100%",
              padding: "0.75rem",
              background: "#4f46e5",
              color: "white",
              fontWeight: "600",
              borderRadius: "0.75rem",
              border: "none",
              cursor: "pointer",
            }}
          >
            Register
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(to bottom right, #e0e7ff, #fce7f3, #fef9c3)",
      padding: "2rem",
    }}>
      <h1 style={{ fontSize: "2rem", fontWeight: "800", marginBottom: "1.5rem", color: "#4338ca" }}>
        Welcome, {student.name}! 🎉
      </h1>

      {!selectedCategory ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: "1rem" }}>
          {categories.map((cat) => (
            <div
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                cursor: "pointer",
                textAlign: "center",
                padding: "1.5rem",
                borderRadius: "1rem",
                background: "white",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                transition: "transform 0.2s",
              }}
            >
              <div style={{ fontSize: "1.25rem", marginBottom: "0.5rem", color: "#4f46e5" }}>📚</div>
              <p style={{ fontWeight: "600", color: "#1f2937" }}>{cat}</p>
            </div>
          ))}
        </div>
      ) : (
        <div>
          <button
            onClick={() => setSelectedCategory(null)}
            style={{
              marginBottom: "1rem",
              background: "none",
              border: "none",
              color: "#4f46e5",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            ← Back to Categories
          </button>

          <h2 style={{ fontSize: "1.5rem", fontWeight: "700", marginBottom: "1rem", color: "#4338ca" }}>
            {selectedCategory} Books
          </h2>

          <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1.5rem" }}>
            <input
              placeholder="Enter Book Name"
              value={book}
              onChange={(e) => setBook(e.target.value)}
              style={{ flex: 1, padding: "0.5rem", borderRadius: "0.5rem", border: "2px solid #c7d2fe" }}
            />
            <button
              onClick={handleBookRegister}
              style={{
                padding: "0.5rem 1rem",
                background: "#4f46e5",
                color: "white",
                borderRadius: "0.5rem",
                border: "none",
                cursor: "pointer",
              }}
            >
              Register
            </button>
          </div>

          <h3 style={{ fontWeight: "600", marginBottom: "0.75rem", color: "#4338ca" }}>📅 Reminders</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {reminders.map((r, i) => (
              <div
                key={i}
                style={{
                  padding: "0.75rem",
                  borderRadius: "0.75rem",
                  background: "white",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ fontWeight: "500", color: "#1f2937" }}>{r.title}</span>
                <span style={{ fontSize: "0.875rem", color: "#4f46e5" }}>🔔 {r.date}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
