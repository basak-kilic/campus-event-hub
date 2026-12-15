import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getEvents, deleteEvent } from "../services/api";

export default function EventList() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchEvents() {
      try {
        setLoading(true);
        setError("");
        const data = await getEvents();
        const list = Array.isArray(data) ? data : data?.events || [];
        if (isMounted) {
          setEvents(list);
        }
      } catch (err) {
        if (isMounted) {
          setError(err?.message || "Etkinlikler yüklenirken bir hata oluştu.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchEvents();

    return () => {
      isMounted = false;
    };
  }, []);

  async function handleDelete(id) {
    try {
      setDeletingId(id);
      setError("");
      await deleteEvent(id);
      setEvents((prev) => prev.filter((event) => event.id !== id));
    } catch (err) {
      setError(err?.message || "Etkinlik silinirken bir hata oluştu.");
    } finally {
      setDeletingId(null);
    }
  }

  const categories = [
    "ALL",
    ...Array.from(
      new Set(
        events
          .map((event) => event.category)
          .filter((cat) => typeof cat === "string" && cat.trim() !== "")
      )
    ),
  ];

  const filteredEvents = events.filter((event) => {
    const title = (event.title || "").toLowerCase();
    const matchesSearch = title.includes(searchTerm.trim().toLowerCase());
    const matchesCategory =
      selectedCategory === "ALL" || event.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "24px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
          gap: "12px",
          flexWrap: "wrap",
        }}
      >
        <h1 style={{ margin: 0 }}>Etkinlikler</h1>
        <Link
          to="/events/new"
          style={{
            padding: "10px 16px",
            backgroundColor: "#2563eb",
            color: "#ffffff",
            textDecoration: "none",
            borderRadius: "6px",
            fontWeight: 600,
          }}
        >
          + Yeni Etkinlik Ekle
        </Link>
      </div>

      <div
        style={{
          display: "flex",
          gap: "12px",
          marginBottom: "20px",
          flexWrap: "wrap",
        }}
      >
        <input
          type="text"
          placeholder="Etkinlik başlığına göre ara..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            flex: "1 1 240px",
            padding: "8px 12px",
            borderRadius: "6px",
            border: "1px solid #cbd5e1",
          }}
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{
            padding: "8px 12px",
            borderRadius: "6px",
            border: "1px solid #cbd5e1",
          }}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category === "ALL" ? "Tüm Kategoriler" : category}
            </option>
          ))}
        </select>
      </div>

      {loading && <p>Etkinlikler yükleniyor...</p>}

      {!loading && error && (
        <p style={{ color: "#dc2626", fontWeight: 500 }}>{error}</p>
      )}

      {!loading && !error && filteredEvents.length === 0 && (
        <p>Henüz etkinlik yok.</p>
      )}

      {!loading && !error && filteredEvents.length > 0 && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "16px",
          }}
        >
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              style={{
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "12px",
              }}
            >
              <div>
                {event.category && (
                  <span
                    style={{
                      display: "inline-block",
                      fontSize: "12px",
                      padding: "2px 8px",
                      borderRadius: "999px",
                      backgroundColor: "#f1f5f9",
                      marginBottom: "8px",
                    }}
                  >
                    {event.category}
                  </span>
                )}
                <h2 style={{ margin: "0 0 8px 0", fontSize: "18px" }}>
                  {event.title}
                </h2>
                {event.description && (
                  <p style={{ margin: 0, color: "#475569", fontSize: "14px" }}>
                    {event.description}
                  </p>
                )}
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "8px",
                  marginTop: "8px",
                }}
              >
                <Link to={`/events/${event.id}`}>Detay</Link>

                <button
                  type="button"
                  onClick={() => handleDelete(event.id)}
                  disabled={deletingId === event.id}
                  style={{
                    padding: "6px 12px",
                    backgroundColor: "#dc2626",
                    color: "#ffffff",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  {deletingId === event.id ? "Siliniyor..." : "Sil"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}