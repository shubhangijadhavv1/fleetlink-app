// @desc   Get all bookings
// @route  GET /api/bookings
exports.getBookings = async (req, res) => {
    try {
        const bookings = await BookingModel.find().sort({ createdAt: -1 });
        res.status(200).json(bookings);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch bookings.' });
    }
};

// @desc   Delete a booking by ID
// @route  DELETE /api/bookings/:id
exports.deleteBooking = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await BookingModel.findByIdAndDelete(id);
        if (!deleted) {
            return res.status(404).json({ message: 'Booking not found.' });
        }
        res.status(200).json({ message: 'Booking cancelled successfully.' });
    } catch (error) {
        res.status(500).json({ message: 'Failed to cancel booking.' });
    }
};
const BookingModel = require('../models/BookingModel');
const VehicleModel = require('../models/VehicleModel');
const { calculateRideDuration } = require('../utils/calculateRideDuration');
const mongoose = require('mongoose');

// @desc   Create a new booking
// @route  POST /api/bookings
exports.createBooking = async (req, res) => {
    try {
        const { vehicleId, fromPincode, toPincode, startTime, customerId,vehicleName } = req.body;

        if (!vehicleId || !fromPincode || !toPincode || !startTime || !customerId || !vehicleName) {
            return res.status(400).json({ message: 'Missing required booking information' });
        }
        
        if (!mongoose.Types.ObjectId.isValid(vehicleId)) {
            return res.status(404).json({ message: 'Vehicle not found.' });
        }

        const vehicle = await VehicleModel.findById(vehicleId);
        if (!vehicle) {
            return res.status(404).json({ message: 'Vehicle not found.' });
        }

        const rideDurationHours = calculateRideDuration(fromPincode, toPincode);
        const requestedStartTime = new Date(startTime);
        const requestedEndTime = new Date(requestedStartTime.getTime() + rideDurationHours * 60 * 60 * 1000);

        const conflictingBooking = await BookingModel.findOne({
            vehicleId: vehicleId,
            startTime: { $lt: requestedEndTime },
            endTime: { $gt: requestedStartTime },
        });

        if (conflictingBooking) {
            return res.status(409).json({ message: 'Vehicle became unavailable. Please try another.' });
        }

        const booking = new BookingModel({
            vehicleId,
            fromPincode,
            toPincode,
            startTime: requestedStartTime,
            endTime: requestedEndTime,
            customerId,
            vehicleName
        });

        const createdBooking = await booking.save();
        res.status(201).json(createdBooking);

    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'An unknown server error occurred.';
        res.status(500).json({ message: 'Server error', error: errorMessage });
    }
};
