const express = require("express");
const cors = require("cors");
const { PrismaClient } = require("@prisma/client");

const app = express();
const prisma = new PrismaClient();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// 1. GET /api/events - Tüm etkinlikleri listele
app.get("/api/events", async (req, res) => {
  try {
    const events = await prisma.event.findMany({
      orderBy: { id: "asc" },
      include: { user: true }

    });
    res.json(events);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch events" });
  }
});

// 2. GET /api/events/:id - Tek etkinliğin detayını getir
app.get("/api/events/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "Invalid event ID" });
  }

  try {
    const event = await prisma.event.findUnique({
      where: { id },
      include: { user: true }

    });
    if (!event) {
      return res.status(404).json({ error: "Event not found" });
    }
    res.json(event);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch event" });
  }
});

// 3. POST /api/events - Yeni etkinlik oluştur
app.post("/api/events", async (req, res) => {
  const {
    title,
    category,
    date,
    time,
    location,
    organizer,
    capacity,
    registered,
    description
  } = req.body;

  if (!title || !title.trim() || !date) {
    return res.status(400).json({ error: "title and date are required" });
  }

  try {
    const admin = await prisma.user.findFirst();
    const newEvent = await prisma.event.create({
      data: {
        title: title.trim(),
        category: category ? category.trim() : "Genel",
        date: new Date(date),
        time: time ? time.trim() : "10:00",
        location: location ? location.trim() : "Kampüs",
        organizer: organizer ? organizer.trim() : "Öğrenci Topluluğu",
        capacity: capacity !== undefined && capacity !== "" ? Number(capacity) : 50,
        registered: registered !== undefined && registered !== "" ? Number(registered) : 0,
        description: description ? description.trim() : null,
        organizerId: admin ? admin.id : null
      }
    });
    res.status(201).json(newEvent);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create event" });
  }
});

// 4. PUT /api/events/:id - Mevcut etkinliği güncelle (Edit sayfası için)
app.put("/api/events/:id", async (req, res) => {
  const id = Number(req.params.id);
  const {
    title,
    category,
    date,
    time,
    location,
    organizer,
    capacity,
    registered,
    description
  } = req.body;

  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "Invalid event ID" });
  }
  if (!title || !title.trim() || !date) {
    return res.status(400).json({ error: "title and date are required" });
  }

  try {
    const updatedEvent = await prisma.event.update({
      where: { id },
      data: {
        title: title.trim(),
        category: category !== undefined ? category.trim() : undefined,
        date: new Date(date),
        time: time !== undefined ? time.trim() : undefined,
        location: location !== undefined ? location.trim() : undefined,
        organizer: organizer !== undefined ? organizer.trim() : undefined,
        capacity: capacity !== undefined && capacity !== "" ? Number(capacity) : undefined,
        registered: registered !== undefined && registered !== "" ? Number(registered) : undefined,
        description: description !== undefined ? description.trim() : null
      }
    });
    res.json(updatedEvent);
  } catch (err) {
    if (err.code === "P2025") {
      return res.status(404).json({ error: "Event not found" });
    }
    console.error(err);
    res.status(500).json({ error: "Failed to update event" });
  }
});


// 5. DELETE /api/events/:id - Etkinliği sil
app.delete("/api/events/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "Invalid event ID" });
  }

  try {
    await prisma.event.delete({
      where: { id }
    });
    res.status(204).send();
  } catch (err) {
    if (err.code === "P2025") {
      return res.status(404).json({ error: "Event not found" });
    }
    console.error(err);
    res.status(500).json({ error: "Failed to delete event" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});