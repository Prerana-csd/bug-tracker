const request = require("supertest");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const app = require("../app");
const Bug = require("../models/Bug");

// Load environment variables from server/.env
dotenv.config();

// Connect to a separate test database so real app data is never touched
const TEST_DB_NAME = "bug_tracker_test";

jest.setTimeout(20000);

beforeAll(async () => {
  const mongoUri = process.env.TEST_MONGO_URI || process.env.MONGO_URI;
  if (!mongoUri) {
    throw new Error("MONGO_URI or TEST_MONGO_URI must be set in server/.env");
  }
  await mongoose.connect(mongoUri, {
    dbName: TEST_DB_NAME,
    serverSelectionTimeoutMS: 10000,
  });
});

beforeEach(async () => {
  // Start each test with a clean bugs collection
  await Bug.deleteMany({});
});

afterAll(async () => {
  // Only drop the dedicated test database, then close the connection cleanly
  if (mongoose.connection.readyState === 1 && mongoose.connection.name === TEST_DB_NAME) {
  await mongoose.connection.db.collection("bugs").deleteMany({});
  }
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
  }
});

describe("Bug Tracker API (/api/bugs)", () => {
  test("POST /api/bugs creates a new bug", async () => {
    const newBug = {
      title: "Login button broken",
      description: "Clicking login does nothing",
      priority: "High",
      status: "Open",
    };

    const res = await request(app).post("/api/bugs").send(newBug);

    expect(res.statusCode).toBe(201);
    expect(res.body._id).toBeDefined();
    expect(res.body.title).toBe(newBug.title);
    expect(res.body.description).toBe(newBug.description);
    expect(res.body.priority).toBe(newBug.priority);
    expect(res.body.status).toBe(newBug.status);
  });

  test("POST /api/bugs returns 400 when title is missing", async () => {
    const res = await request(app).post("/api/bugs").send({
      description: "Missing title test",
      priority: "Low",
    });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toMatch(/title is required/i);
  });

  test("POST /api/bugs returns 400 when priority is invalid", async () => {
    const res = await request(app).post("/api/bugs").send({
      title: "Invalid priority bug",
      priority: "Urgent",
    });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toMatch(/priority/i);
  });

  test("GET /api/bugs returns all bugs", async () => {
    await Bug.create([
      { title: "Bug one", priority: "Low", status: "Open" },
      { title: "Bug two", priority: "High", status: "Closed" },
    ]);

    const res = await request(app).get("/api/bugs");

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body).toHaveLength(2);
  });

  test("GET /api/bugs?status=Open filters bugs by status", async () => {
    await Bug.create([
      { title: "Open bug", status: "Open" },
      { title: "In progress bug", status: "In Progress" },
      { title: "Closed bug", status: "Closed" },
    ]);

    const res = await request(app).get("/api/bugs?status=Open");

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].title).toBe("Open bug");
    expect(res.body[0].status).toBe("Open");
  });

  test("GET /api/bugs/:id returns 400 for an invalid id", async () => {
    const res = await request(app).get("/api/bugs/not-a-valid-id");

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toMatch(/invalid bug id/i);
  });

  test("GET /api/bugs/:id returns 404 for an unknown id", async () => {
    const unknownId = new mongoose.Types.ObjectId().toString();
    const res = await request(app).get(`/api/bugs/${unknownId}`);

    expect(res.statusCode).toBe(404);
    expect(res.body.message).toMatch(/bug not found/i);
  });

  test("PUT /api/bugs/:id updates an existing bug", async () => {
    const bug = await Bug.create({
      title: "Old title",
      description: "Old description",
      priority: "Low",
      status: "Open",
    });

    const res = await request(app).put(`/api/bugs/${bug._id}`).send({
      title: "Updated title",
      description: "Updated description",
      priority: "High",
      status: "In Progress",
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.title).toBe("Updated title");
    expect(res.body.description).toBe("Updated description");
    expect(res.body.priority).toBe("High");
    expect(res.body.status).toBe("In Progress");
  });

  test("DELETE /api/bugs/:id deletes an existing bug", async () => {
    const bug = await Bug.create({
      title: "Bug to delete",
      priority: "Medium",
      status: "Open",
    });

    const deleteRes = await request(app).delete(`/api/bugs/${bug._id}`);
    expect(deleteRes.statusCode).toBe(200);
    expect(deleteRes.body.message).toMatch(/deleted/i);

    const getRes = await request(app).get(`/api/bugs/${bug._id}`);
    expect(getRes.statusCode).toBe(404);
  });
});
