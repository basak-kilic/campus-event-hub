import { BrowserRouter, Route, Routes, Link, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./auth";
import EventList from "./pages/EventList";
import EventDetail from "./pages/EventDetail";
import EventForm from "./pages/EventForm";
import LoginPage from "./pages/LoginPage";
import KvkkPage from "./pages/KvkkPage";

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function AppShell() {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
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
          <Link
            to="/kvkk"
            style={{
              color: "#cbd5e1",
              fontSize: "14px",
              textDecoration: "none",
            }}
          >
            KVKK
          </Link>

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

      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<EventList />} />
          <Route path="/events" element={<EventList />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/kvkk" element={<KvkkPage />} />
          <Route
            path="/events/new"
            element={
              <ProtectedRoute>
                <EventForm />
              </ProtectedRoute>
            }
          />
          <Route path="/events/:id" element={<EventDetail />} />
          <Route
            path="/events/:id/edit"
            element={
              <ProtectedRoute>
                <EventForm />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>

      <footer
        style={{
          textAlign: "center",
          padding: "16px",
          backgroundColor: "#1e293b",
          borderTop: "1px solid #334155",
          color: "#94a3b8",
          fontSize: "13px",
          marginTop: "32px",
        }}
      >
        Campus Event Hub &copy; 2026 |{" "}
        <Link
          to="/kvkk"
          style={{ color: "#60a5fa", textDecoration: "underline" }}
        >
          KVKK Aydınlatma Metni
        </Link>
      </footer>
    </div>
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
