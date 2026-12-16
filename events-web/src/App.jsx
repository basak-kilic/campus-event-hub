import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import EventList from "./pages/EventList";
import EventDetail from "./pages/EventDetail";
import EventForm from "./pages/EventForm";

export default function App() {
  return (
    <BrowserRouter>
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
          padding: "16px 24px",
          backgroundColor: "#1e293b",
          borderBottom: "1px solid #334155",
        }}
      >
        <Link
          to="/"
          style={{
            color: "#ffffff",
            fontSize: "22px",
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          Campus Event Hub
        </Link>

        <Link
          to="/events/new"
          style={{
            padding: "10px 16px",
            backgroundColor: "#2563eb",
            color: "#ffffff",
            borderRadius: "6px",
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          + New Event
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<EventList />} />
        <Route path="/events" element={<EventList />} />
        <Route path="/events/new" element={<EventForm />} />
        <Route path="/events/:id" element={<EventDetail />} />
        <Route path="/events/:id/edit" element={<EventForm />} />
      </Routes>
    </BrowserRouter>
  );
}