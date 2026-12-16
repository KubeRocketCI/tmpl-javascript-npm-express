import request from "supertest";
import { describe, expect, it } from "vitest";
import { app } from "./app.js";

describe("GET /", () => {
  it("returns the greeting", async () => {
    const res = await request(app).get("/");

    expect(res.status).toBe(200);
    expect(res.text).toBe("Hello, World!");
  });

  it("returns 404 for an unknown route", async () => {
    const res = await request(app).get("/missing");

    expect(res.status).toBe(404);
  });
});
