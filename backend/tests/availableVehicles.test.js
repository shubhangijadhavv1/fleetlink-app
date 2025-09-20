
const request = require('supertest');
const mongoose = require('mongoose');
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
jest.setTimeout(20000);
let VehicleModel;
let BookingModel;
let app;

beforeAll(async () => {
  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI environment variable is not set. Please set it to your Atlas connection string including the database name.');
  }
  await mongoose.connect(process.env.MONGO_URI);
  VehicleModel = require('../src/models/VehicleModel');
  BookingModel = require('../src/models/BookingModel');
  app = require('../src/server');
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
  await BookingModel.deleteMany();
});

describe('GET /api/vehicles/available', () => {
  it('should return available vehicles with correct duration', async () => {
    const vehicle = await VehicleModel.create({ name: 'Big Truck', capacityKg: 2000, tyres: 8 });
    console.log('Created vehicle:', vehicle);
    const res = await request(app)
      .get('/api/vehicles/available')
      .query({
        capacityRequired: 1000,
        fromPincode: '100001',
        toPincode: '100010',
        startTime: new Date().toISOString(),
      });
    console.log('API response:', res.body);
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body[0]).toHaveProperty('estimatedRideDurationHours');
    expect(res.body[0].capacityKg).toBeGreaterThanOrEqual(1000);
  });

  it('should not return vehicles with overlapping bookings', async () => {
    const vehicle = await VehicleModel.create({ name: 'Overlap Truck', capacityKg: 3000, tyres: 10 });
    const startTime = new Date();
    const endTime = new Date(startTime.getTime() + 3 * 60 * 60 * 1000); // 3 hours later
    await BookingModel.create({
      vehicleId: vehicle._id,
      fromPincode: '100001',
      toPincode: '100004',
      startTime,
      endTime,
      customerId: 'cust1',
    });
    const res = await request(app)
      .get('/api/vehicles/available')
      .query({
        capacityRequired: 2000,
        fromPincode: '100001',
        toPincode: '100004',
        startTime: startTime.toISOString(),
      });
    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(0);
  });
});
