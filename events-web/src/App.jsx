import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import { AuthProvider, useAuth } from "./auth";
import EventList from "./pages/EventList";
import EventDetail from "./pages/EventDetail";
import EventForm from "./pages/EventForm";
import LoginPage from "./pages/LoginPage";

function AppShell() {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <>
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

        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {isAuthenticated ? (
            <>
              <span style={{ color: "#e2e8f0", fontSize: "14px" }}>
                {user?.name || user?.email}
              </span>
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
              <button
                type="button"
                onClick={logout}
                style={{
                  padding: "10px 14px",
                  backgroundColor: "#dc2626",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "6px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Çıkış Yap
              </button>
            </>
          ) : (
            <Link
              to="/login"
              style={{
                padding: "10px 16px",
                backgroundColor: "#2563eb",
                color: "#ffffff",
                borderRadius: "6px",
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              Giriş Yap
            </Link>
          )}
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<EventList />} />
        <Route path="/events" element={<EventList />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/events/new"
          element={isAuthenticated ? <EventForm /> : <LoginPage />}
        />
        <Route path="/events/:id" element={<EventDetail />} />
        <Route
          path="/events/:id/edit"
          element={isAuthenticated ? <EventForm /> : <LoginPage />}
        />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </AuthProvider>
  );
}
