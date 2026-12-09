
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});



// GET all events
app.get("/api/events", async (req, res) => {
  try {
    const events = await prisma.event.findMany({
      orderBy: { date: "asc" },
    });
    res.json(events);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch events" });
  }
});

// GET single event by ID
app.get("/api/events/:id", async (req, res) => {
  const id = Number(req.params.id);
  const event = await prisma.event.findUnique({ where: { id } });
  if (!event) {
    return res.status(404).json({ error: "Event not found" });
  }
  res.json(event);
});
app.post("/api/events", async (req, res) => {
  const { title, date, description } = req.body;

  if (!title || !date) {
    return res.status(400).json({ error: "title and date are required" });
  }

  try {
    const event = await prisma.event.create({
      data: {
        title,
        date: new Date(date),
        ...(description !== undefined ? { description } : {}),
      },
    });
    res.status(201).json(event);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create event" });
  }
});
app.put("/api/events/:id", (req, res) => {
  const id = Number(req.params.id);
  const event = events.find((item) => item.id === id);

  if (!event) {
    return res.status(404).json({ error: "Event not found" });
  }

  const { title, date, description } = req.body;
  if (title !== undefined) event.title = title;
  if (date !== undefined) event.date = date;
  if (description !== undefined) event.description = description;

  return res.json(event);
});

app.delete("/api/events/:id", (req, res) => {
  const id = Number(req.params.id);
  const exists = events.some((item) => item.id === id);

  if (!exists) {
    return res.status(404).json({ error: "Event not found" });
  }

  events = events.filter((item) => item.id !== id);
  return res.status(204).end();
});
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});