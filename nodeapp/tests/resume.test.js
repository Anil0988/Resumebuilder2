const request = require("supertest");
const mongoose = require("mongoose");
const Resume = require("../models/resumeModel");

// Set test environment before importing app
process.env.NODE_ENV = 'test';
const app = require("../app");

// Mock mongoose connection for tests
beforeAll(async () => {
  // Mock mongoose connection
  mongoose.connection.readyState = 1;
});

// Mock Resume model methods
const mockResume = {
  _id: '507f1f77bcf86cd799439011',
  fullName: 'John Doe',
  email: 'john@example.com',
  phone: '1234567890',
  summary: 'Sample Summary',
  skills: ['Java', 'Node.js'],
  education: ['B.Tech'],
  experience: ['Company A'],
  save: jest.fn().mockResolvedValue(this)
};

// Mock Resume static methods
Resume.prototype.save = jest.fn().mockResolvedValue(mockResume);
Resume.find = jest.fn();
Resume.findById = jest.fn();
Resume.findByIdAndDelete = jest.fn();
Resume.create = jest.fn();
Resume.deleteMany = jest.fn().mockResolvedValue({});

// Reset mocks before each test
beforeEach(() => {
  jest.clearAllMocks();
});

describe("Resume API Tests", () => {
  const sampleResumeData = {
    fullName: "John Doe",
    email: "john@example.com",
    phone: "1234567890",
    summary: "Sample Summary",
    skills: ["Java", "Node.js"],
    education: ["B.Tech"],
    experience: ["Company A"],
  };

  test("POST /api/resumes - Save a resume", async () => {
    // Mock the save method to return the resume with an ID
    const mockSavedResume = { ...sampleResumeData, _id: mockResume._id };
    Resume.prototype.save = jest.fn().mockResolvedValue(mockSavedResume);

    const response = await request(app)
      .post("/api/resumes")
      .send(sampleResumeData);

    expect(response.statusCode).toBe(201);
    expect(response.body.fullName).toBe("John Doe");
    expect(response.body.email).toBe("john@example.com");
    expect(response.body._id).toBeDefined();
  });

  test("GET /api/resumes - Get all resumes", async () => {
    // Mock find to return array of resumes
    Resume.find.mockResolvedValue([mockResume]);

    const response = await request(app).get("/api/resumes");
    
    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBe(1);
    expect(response.body[0].email).toBe("john@example.com");
  });

  test("GET /api/resumes/:id - Get a resume by ID", async () => {
    // Mock findById to return the resume
    Resume.findById.mockResolvedValue(mockResume);

    const response = await request(app).get(`/api/resumes/${mockResume._id}`);
    
    expect(response.statusCode).toBe(200);
    expect(response.body.phone).toBe("1234567890");
    expect(response.body._id).toBe(mockResume._id);
  });

  test("GET /api/resumes/:id - Get non-existent resume", async () => {
    // Mock findById to return null
    Resume.findById.mockResolvedValue(null);
    
    const fakeId = new mongoose.Types.ObjectId();
    const response = await request(app).get(`/api/resumes/${fakeId}`);
    
    expect(response.statusCode).toBe(404);
    expect(response.body.message).toBe("Resume not found");
  });

  test("DELETE /api/resumes/:id - Delete a resume", async () => {
    // Mock findByIdAndDelete to return the deleted resume
    Resume.findByIdAndDelete.mockResolvedValue(mockResume);

    const response = await request(app).delete(`/api/resumes/${mockResume._id}`);
    
    expect(response.statusCode).toBe(204);
  });

  test("GET /api/resumes/:id/pdf - Generate PDF for a resume", async () => {
    // Mock findById to return the resume
    Resume.findById.mockResolvedValue(mockResume);

    const response = await request(app).get(`/api/resumes/${mockResume._id}/pdf`);
    
    expect(response.statusCode).toBe(200);
    expect(response.headers["content-type"]).toBe("application/pdf");
    expect(response.headers["content-disposition"]).toContain("attachment");
  });

  test("GET /api/resumes/:id/pdf - Generate PDF for non-existent resume", async () => {
    // Mock findById to return null
    Resume.findById.mockResolvedValue(null);
    
    const fakeId = new mongoose.Types.ObjectId();
    const response = await request(app).get(`/api/resumes/${fakeId}/pdf`);
    
    expect(response.statusCode).toBe(404);
    expect(response.body.message).toBe("Resume not found");
  });
});