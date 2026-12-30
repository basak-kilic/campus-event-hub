const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { PrismaClient } = require("@prisma/client");
const { validateEvent } = require("./validate.js");

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// Auth Middleware (401)
function requireAuth(req, res, next) {
  const token = (req.headers.authorization || "").replace("Bearer ", "");
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Please log in" });
  }
}

// --- AUTH ROUTES ---
app.post("/api/auth/register", async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password || password.length < 8) {
    return res.status(400).json({ error: "Name, email, password (8+)" });
  }
  try {
    const used = await prisma.user.findUnique({ where: { email } });
    if (used) {
      return res.status(400).json({ error: "Email already used" });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { name, email, passwordHash },
    });
    res.status(201).json({ id: user.id, name: user.name });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to register" });
  }
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "Missing data" });
  }
  try {
    const user = await prisma.user.findUnique({ where: { email } });
    const ok = user && (await bcrypt.compare(password, user.passwordHash));
    if (!ok) {
      return res.status(401).json({ error: "Wrong email or password" });
    }
    const token = jwt.sign(
      { userId: user.id, name: user.name },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );
    res.json({ token, name: user.name });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to login" });
  }
});

// --- EVENT ROUTES ---
app.get("/api/events", async (req, res) => {
  try {
    const events = await prisma.event.findMany({
      orderBy: { id: "asc" },
      include: { user: true },
    });
    res.json(events);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch events" });
  }
});

app.get("/api/events/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "Invalid event ID" });
  }
  try {
    const event = await prisma.event.findUnique({
      where: { id },
      include: { user: true },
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

app.post("/api/events", requireAuth, async (req, res) => {
  const error = validateEvent(req.body);
  if (error) return res.status(400).json({ error });

  const {
    title,
    category,
    date,
    time,
    location,
    organizer,
    capacity,
    registered,
    description,
  } = req.body;

  try {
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
        organizerId: req.user.userId,
      },
    });
    res.status(201).json(newEvent);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create event" });
  }
});

app.put("/api/events/:id", requireAuth, async (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "Invalid event ID" });
  }
  const error = validateEvent(req.body);
  if (error) return res.status(400).json({ error });

  const {
    title,
    category,
    date,
    time,
    location,
    organizer,
    capacity,
    registered,
    description,
  } = req.body;

  try {
    const existing = await prisma.event.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ error: "Event not found" });
    }
    if (existing.organizerId !== req.user.userId) {
      return res.status(403).json({ error: "Not your event" });
    }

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
        description: description !== undefined ? description.trim() : null,
      },
    });
    res.json(updatedEvent);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update event" });
  }
});

app.delete("/api/events/:id", requireAuth, async (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "Invalid event ID" });
  }
  try {
    const existing = await prisma.event.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ error: "Event not found" });
    }
    if (existing.organizerId !== req.user.userId) {
      return res.status(403).json({ error: "Not your event" });
    }

    await prisma.event.delete({ where: { id } });
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete event" });
  }
});

module.exports = app;
