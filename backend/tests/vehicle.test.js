const request = require('supertest');
const express = require('express');
const mongoose = require('mongoose');
const VehicleModel = require('../src/models/VehicleModel');
const vehicleRoutes = require('../src/routes/vehicleRoutes');

require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
jest.setTimeout(20000);

const app = express();
app.use(express.json());
app.use('/api/vehicles', vehicleRoutes);

// Use a test database
beforeAll(async () => {
  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI environment variable is not set. Please set it to your Atlas connection string including the database name.');
  }
  await mongoose.connect(process.env.MONGO_URI);
});

afterAll(async () => {
  if (mongoose.connection && mongoose.connection.db) {
    try {
      await mongoose.connection.db.dropDatabase();
    } catch (e) {
      // ignore if not allowed on Atlas
    }
  }
  await mongoose.disconnect();
});

afterEach(async () => {
  await VehicleModel.deleteMany();
});

describe('POST /api/vehicles', () => {
  it('should create a vehicle with valid data', async () => {
    const res = await request(app)
      .post('/api/vehicles')
      .send({ name: 'Truck', capacityKg: 1000, tyres: 6 });
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.name).toBe('Truck');
    expect(res.body.capacityKg).toBe(1000);
    expect(res.body.tyres).toBe(6);
  });

  it('should return 400 if required fields are missing', async () => {
    const res = await request(app)
      .post('/api/vehicles')
      .send({ name: 'Mini', tyres: 4 });
    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('message');
  });
});
