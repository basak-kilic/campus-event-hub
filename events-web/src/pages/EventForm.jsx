import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getEvent, createEvent, updateEvent } from "../services/api";

const initialForm = {
  title: "",
  category: "",
  date: "",
  time: "",
  location: "",
  organizer: "",
  capacity: "",
  registered: 0,
  description: "",
};

const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  border: "1px solid #cbd5e1",
  borderRadius: "6px",
  boxSizing: "border-box",
  fontSize: "16px",
  backgroundColor: "#ffffff",
  color: "#1e293b",
};

const labelStyle = {
  display: "block",
  marginBottom: "6px",
  fontWeight: 500,
};

export default function EventForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(isEditMode);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadEvent() {
      setError("");
      setLoadFailed(false);
      setFormData(initialForm);

      if (!id) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const event = await getEvent(id);

        const eventDate = event.date
          ? new Date(event.date)
          : null;

        const validDate =
          eventDate && !Number.isNaN(eventDate.getTime());

        const localDate = validDate
          ? new Date(
              eventDate.getTime() -
                eventDate.getTimezoneOffset() * 60000
            ).toISOString()
          : "";

        if (isMounted) {
          setFormData({
            title: event.title || "",
            category: event.category || "",
            date: localDate.slice(0, 10),
            time: event.time || localDate.slice(11, 16),
            location: event.location || "",
            organizer:
              typeof event.organizer === "object"
                ? event.organizer?.name || ""
                : event.organizer || "",
            capacity: event.capacity ?? "",
            registered: event.registered ?? 0,
            description: event.description || "",
          });
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.message || "An error occurred while loading the event."
          );
          setLoadFailed(true);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadEvent();

    return () => {
      isMounted = false;
    };
  }, [id]);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!formData.title.trim() || !formData.date) {
      setError("Event title and date are required.");
      return;
    }

    if (
      formData.capacity !== "" &&
      Number(formData.registered) > Number(formData.capacity)
    ) {
      setError(
        "Registered participants cannot exceed capacity."
      );
      return;
    }

    try {
      setSaving(true);

      const data = {
        ...formData,
        title: formData.title.trim(),
        date: new Date(
          `${formData.date}T${formData.time || "00:00"}`
        ).toISOString(),
        capacity:
          formData.capacity === ""
            ? null
            : Number(formData.capacity),
        registered: Number(formData.registered || 0),
      };

      if (isEditMode) {
        await updateEvent(id, data);
      } else {
        await createEvent(data);
      }

      navigate("/");
    } catch (err) {
      setError(
        err.message || "An error occurred while saving the event."
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p>Loading event details...</p>;
  }

  if (loadFailed) {
    return (
      <div style={{ padding: "24px" }}>
        <p style={{ color: "crimson" }}>{error}</p>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "800px",
        width: "100%",
        boxSizing: "border-box",
        margin: "24px auto",
        padding: "24px",
        textAlign: "left",
      }}
    >
      <Link to="/" style={{ color: "#2563eb" }}>
        ← Back to Home
      </Link>

      <h1 style={{ fontSize: "32px", margin: "24px 0" }}>
        {isEditMode
          ? "Edit Event"
          : "Create New Event"}
      </h1>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "18px",
          padding: "24px",
          border: "1px solid #e2e8f0",
          borderRadius: "12px",
          backgroundColor: "#ffffff",
          color: "#1e293b",
          colorScheme: "light",
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        }}
      >
        {error && (
          <p role="alert" style={{ color: "#dc2626" }}>
            {error}
          </p>
        )}

        <div>
          <label htmlFor="title" style={labelStyle}>
            Event Title *
          </label>
          <input
            id="title"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter event title"
            required
            style={inputStyle}
          />
        </div>

        <div>
          <label htmlFor="category" style={labelStyle}>
            Category
          </label>
          <input
            id="category"
            name="category"
            type="text"
            value={formData.category}
            onChange={handleChange}
            placeholder="e.g. Seminar"
            style={inputStyle}
          />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "16px",
          }}
        >
          <div>
            <label htmlFor="date" style={labelStyle}>
              Date *
            </label>
            <input
              id="date"
              name="date"
              type="date"
              value={formData.date}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>

          <div>
            <label htmlFor="time" style={labelStyle}>
              Time
            </label>
            <input
              id="time"
              name="time"
              type="time"
              value={formData.time}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>
        </div>

        <div>
          <label htmlFor="location" style={labelStyle}>
            Location
          </label>
          <input
            id="location"
            name="location"
            type="text"
            value={formData.location}
            onChange={handleChange}
            placeholder="Event location"
            style={inputStyle}
          />
        </div>

        <div>
          <label htmlFor="organizer" style={labelStyle}>
            Organizer
          </label>
          <input
            id="organizer"
            name="organizer"
            type="text"
            value={formData.organizer}
            onChange={handleChange}
            placeholder="Organizing person or club"
            style={inputStyle}
          />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "16px",
          }}
        >
          <div>
            <label htmlFor="capacity" style={labelStyle}>
              Capacity
            </label>
            <input
              id="capacity"
              name="capacity"
              type="number"
              min="0"
              step="1"
              value={formData.capacity}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>

          <div>
            <label htmlFor="registered" style={labelStyle}>
              Registered Participants
            </label>
            <input
              id="registered"
              name="registered"
              type="number"
              min="0"
              step="1"
              value={formData.registered}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>
        </div>

        <div>
          <label htmlFor="description" style={labelStyle}>
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter event description..."
            rows="5"
            style={{
              ...inputStyle,
              resize: "vertical",
              fontFamily: "inherit",
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          <Link
            to="/"
            style={{
              padding: "10px 16px",
              border: "1px solid #cbd5e1",
              borderRadius: "6px",
              color: "#475569",
              textDecoration: "none",
            }}
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={saving}
            style={{
              padding: "10px 16px",
              backgroundColor: "#2563eb",
              color: "#ffffff",
              border: "none",
              borderRadius: "6px",
              fontWeight: 600,
              cursor: saving ? "not-allowed" : "pointer",
              opacity: saving ? 0.7 : 1,
            }}
          >
            {saving
              ? "Saving..."
              : isEditMode
                ? "Save Changes"
                : "Save Event"}
          </button>
        </div>
      </form>
    </div>
  );
}
