const request = require("supertest");
const app = require("./app");

describe("GET /api/health", () => {
  test("returns status 404", async () => {
    const response = await request(app).get("/api/health");

    expect(response.statusCode).toBe(404);
  });
});
