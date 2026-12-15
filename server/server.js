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
      include: { organizer: true }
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
      include: { organizer: true }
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
  const { title, date, description } = req.body;

  if (!title || !title.trim() || !date) {
    return res.status(400).json({ error: "title and date are required" });
  }

  try {
    const admin = await prisma.user.findFirst();
    const newEvent = await prisma.event.create({
      data: {
        title: title.trim(),
        date: new Date(date),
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
  const { title, date, description } = req.body;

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
        date: new Date(date),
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