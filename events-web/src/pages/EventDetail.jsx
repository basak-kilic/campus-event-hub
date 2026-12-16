import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getEvent, deleteEvent } from "../services/api";

export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function fetchEventDetail() {
      try {
        setLoading(true);
        setError("");
        const data = await getEvent(id);
        if (isMounted) {
          setEvent(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "An error occurred while loading event details.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchEventDetail();

    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${event?.title || "this event"}"?`
    );
    if (!confirmed) return;

    try {
      setDeleting(true);
      await deleteEvent(id);
      navigate("/");
    } catch (err) {
      alert(err.message || "An error occurred while deleting the event.");
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <p>Loading event details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ maxWidth: "800px", margin: "2rem auto", padding: "1.5rem" }}>
        <p style={{ color: "crimson", marginBottom: "1rem" }}>Error: {error}</p>
        <Link to="/">← Back to Home</Link>
      </div>
    );
  }

  if (!event) {
    return (
      <div style={{ maxWidth: "800px", margin: "2rem auto", padding: "1.5rem" }}>
        <p style={{ marginBottom: "1rem" }}>Event not found.</p>
        <Link to="/">← Back to Home</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "800px", margin: "2rem auto", padding: "1.5rem" }}>
      <div style={{ marginBottom: "1rem" }}>
        <Link to="/">← Back to Home</Link>
      </div>

      <article
        style={{
          border: "1px solid #e2e8f0",
          borderRadius: "12px",
          padding: "2rem",
          backgroundColor: "#ffffff",
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem",
            flexWrap: "wrap",
          }}
        >
          <span
            style={{
              backgroundColor: "#edf2f7",
              color: "#2d3748",
              padding: "0.25rem 0.75rem",
              borderRadius: "999px",
              fontSize: "0.875rem",
              fontWeight: 600,
            }}
          >
            {event.category}
          </span>

          <div style={{ display: "flex", gap: "0.75rem" }}>
            <Link
              to={`/events/${id}/edit`}
              style={{
                padding: "0.5rem 1rem",
                backgroundColor: "#3182ce",
                color: "#fff",
                borderRadius: "6px",
                textDecoration: "none",
                fontWeight: 500,
              }}
            >
              Edit
            </Link>

            <button
              type="button"
              onClick={handleDelete}
              disabled={deleting}
              style={{
                padding: "0.5rem 1rem",
                backgroundColor: "#e53e3e",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                cursor: deleting ? "not-allowed" : "pointer",
                fontWeight: 500,
              }}
            >
              {deleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        </div>

        <h1 style={{ marginTop: "1rem", marginBottom: "1.5rem" }}>{event.title}</h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "1rem",
            marginBottom: "1.5rem",
          }}
        >
          <div>
            <strong>Date:</strong>{" "}
            {event.date ? new Date(event.date).toLocaleDateString("en-GB") : "-"}
          </div>
          <div>
            <strong>Time:</strong> {event.time || "-"}
          </div>
          <div>
            <strong>Location:</strong> {event.location || "-"}
          </div>
          <div>
            <strong>Organizer:</strong> {(typeof event.organizer === "object" ? event.organizer?.name : event.organizer) || "-"}
          </div>
          <div>
            <strong>Capacity:</strong> {event.capacity ?? "-"}
          </div>
          <div>
            <strong>Registered Participants:</strong> {event.registered ?? 0}
          </div>
        </div>

        <div>
          <h3>Description</h3>
          <p style={{ lineHeight: 1.6, color: "#4a5568" }}>
            {event.description || "No description provided."}
          </p>
        </div>
      </article>
    </div>
  );
}



