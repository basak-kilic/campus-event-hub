import { describe, it, expect, beforeAll } from "vitest";
import request from "supertest";
import app from "../app.js";

let token;

beforeAll(async () => {
  const email = `t${Date.now()}@test.com`;
  await request(app)
    .post("/api/auth/register")
    .send({ name: "Tester", email, password: "test12345" });

  const res = await request(app)
    .post("/api/auth/login")
    .send({ email, password: "test12345" });

  token = res.body.token;
});

describe("Events API", () => {
  const good = { title: "Test event", date: "2026-12-30" };

  it("lists events", async () => {
    const res = await request(app).get("/api/events");
    expect(res.status).toBe(200);
  });

  it("returns 404 for a missing event", async () => {
    const res = await request(app).get("/api/events/999999");
    expect(res.status).toBe(404);
  });

  it("needs a token to create", async () => {
    const res = await request(app).post("/api/events").send(good);
    expect(res.status).toBe(401);
  });

  it("refuses an event without a title", async () => {
    const res = await request(app)
      .post("/api/events")
      .set("Authorization", "Bearer " + token)
      .send({ ...good, title: "" });
    expect(res.status).toBe(400);
  });

  it("creates an event with a token", async () => {
    const res = await request(app)
      .post("/api/events")
      .set("Authorization", "Bearer " + token)
      .send(good);
    expect(res.status).toBe(201);
    expect(res.body.title).toBe("Test event");
  });
});
