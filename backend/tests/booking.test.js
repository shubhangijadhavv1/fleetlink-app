
const request = require('supertest');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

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

describe('POST /api/bookings', () => {
  it('should create a booking if vehicle is available', async () => {
    const vehicle = await VehicleModel.create({ name: 'Bookable Truck', capacityKg: 1500, tyres: 6 });
    console.log('Created vehicle:', vehicle);
    const startTime = new Date();
    const res = await request(app)
      .post('/api/bookings')
      .send({
        vehicleId: vehicle._id,
        fromPincode: '100001',
        toPincode: '100010',
        startTime: startTime.toISOString(),
        customerId: 'cust2',
      });
    console.log('Booking API response:', res.statusCode, res.body);
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.vehicleId).toBe(vehicle._id.toString());
  });

  it('should return 409 if vehicle is already booked for overlapping time', async () => {
    const vehicle = await VehicleModel.create({ name: 'Conflict Truck', capacityKg: 2000, tyres: 8 });
    const startTime = new Date();
    const endTime = new Date(startTime.getTime() + 2 * 60 * 60 * 1000);
    await BookingModel.create({
      vehicleId: vehicle._id,
      fromPincode: '100001',
      toPincode: '100003',
      startTime,
      endTime,
      customerId: 'cust3',
    });
    const res = await request(app)
      .post('/api/bookings')
      .send({
        vehicleId: vehicle._id,
        fromPincode: '100001',
        toPincode: '100003',
        startTime: startTime.toISOString(),
        customerId: 'cust4',
      });
    expect(res.statusCode).toBe(409);
    expect(res.body).toHaveProperty('message');
  });

  it('should return 404 if vehicleId does not exist', async () => {
    const fakeId = new mongoose.Types.ObjectId();
    const res = await request(app)
      .post('/api/bookings')
      .send({
        vehicleId: fakeId,
        fromPincode: '100001',
        toPincode: '100003',
        startTime: new Date().toISOString(),
        customerId: 'cust5',
      });
    expect(res.statusCode).toBe(404);
    expect(res.body).toHaveProperty('message');
  });
});
