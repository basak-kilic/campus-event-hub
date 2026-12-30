import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth";

export default function LoginPage() {
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setInfo("");
    setLoading(true);

    try {
      if (mode === "login") {
        await login(email, password);
        navigate("/");
      } else {
        const res = await register(name, email, password);
        if (res?.token || res?.accessToken) {
          navigate("/");
        } else {
          setInfo("Kayıt tamamlandı. Şimdi giriş yapabilirsin.");
          setMode("login");
        }
      }
    } catch (err) {
      setError(err.message || "İşlem sırasında hata oluştu.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "48px auto",
        padding: "24px",
        border: "1px solid #cbd5e1",
        borderRadius: "8px",
        backgroundColor: "#ffffff",
      }}
    >
      <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
        <button
          type="button"
          onClick={() => {
            setMode("login");
            setError("");
          }}
          style={{
            flex: 1,
            padding: "10px",
            fontWeight: 600,
            cursor: "pointer",
            backgroundColor: mode === "login" ? "#2563eb" : "#e2e8f0",
            color: mode === "login" ? "#ffffff" : "#0f172a",
            border: "none",
            borderRadius: "6px",
          }}
        >
          Giriş Yap
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("register");
            setError("");
          }}
          style={{
            flex: 1,
            padding: "10px",
            fontWeight: 600,
            cursor: "pointer",
            backgroundColor: mode === "register" ? "#2563eb" : "#e2e8f0",
            color: mode === "register" ? "#ffffff" : "#0f172a",
            border: "none",
            borderRadius: "6px",
          }}
        >
          Kayıt Ol
        </button>
      </div>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "12px" }}>
        {mode === "register" && (
          <input
            type="text"
            placeholder="Ad Soyad"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{ padding: "10px", borderRadius: "6px", border: "1px solid #94a3b8" }}
          />
        )}

        <input
          type="email"
          placeholder="E-posta"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ padding: "10px", borderRadius: "6px", border: "1px solid #94a3b8" }}
        />

        <input
          type="password"
          placeholder="Şifre"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ padding: "10px", borderRadius: "6px", border: "1px solid #94a3b8" }}
        />

        {error && <div style={{ color: "#b91c1c", fontSize: "14px" }}>{error}</div>}
        {info && <div style={{ color: "#15803d", fontSize: "14px" }}>{info}</div>}

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "10px",
            backgroundColor: "#1e293b",
            color: "#ffffff",
            fontWeight: 600,
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          {loading ? "Bekleniyor..." : mode === "login" ? "Giriş Yap" : "Kayıt Ol"}
        </button>
      </form>
    </div>
  );
}
