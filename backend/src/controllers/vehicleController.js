const VehicleModel = require('../models/VehicleModel');
const BookingModel = require('../models/BookingModel');
const { calculateRideDuration } = require('../utils/calculateRideDuration');

// @desc   Add a new vehicle
// @route  POST /api/vehicles
exports.addVehicle = async (req, res) => {
    try {
        const { name, capacityKg, tyres } = req.body;

        if (!name || capacityKg === undefined || tyres === undefined) {
            return res.status(400).json({ message: 'Please provide name, capacityKg, and tyres' });
        }

        const vehicle = new VehicleModel({ name, capacityKg, tyres });
        const createdVehicle = await vehicle.save();
        res.status(201).json(createdVehicle);
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'An unknown server error occurred.';
        res.status(500).json({ message: 'Server error', error: errorMessage });
    }
};

// @desc   Find available vehicles
// @route  GET /api/vehicles/available
exports.findAvailableVehicles = async (req, res) => {
    try {
        const { capacityRequired, fromPincode, toPincode, startTime } = req.query;

        if (!capacityRequired || !fromPincode || !toPincode || !startTime) {
            return res.status(400).json({ message: 'Missing required query parameters' });
        }

        const rideDurationHours = calculateRideDuration(fromPincode, toPincode);
        const requestedStartTime = new Date(startTime);
        const requestedEndTime = new Date(requestedStartTime.getTime() + rideDurationHours * 60 * 60 * 1000);

        const suitableVehicles = await VehicleModel.find({
            capacityKg: { $gte: Number(capacityRequired) },
        });
        
        const suitableVehicleIds = suitableVehicles.map(v => v._id);

        const conflictingBookings = await BookingModel.find({
            vehicleId: { $in: suitableVehicleIds },
            startTime: { $lt: requestedEndTime },
            endTime: { $gt: requestedStartTime },
        }).select('vehicleId');

        const unavailableVehicleIds = new Set(conflictingBookings.map(b => b.vehicleId.toString()));
        
        const availableVehicles = suitableVehicles.filter(
            vehicle => !unavailableVehicleIds.has(vehicle._id.toString())
        );

        const result = availableVehicles.map(v => ({
            ...v.toJSON(),
            estimatedRideDurationHours: rideDurationHours,
        }));

        res.status(200).json(result);
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'An unknown server error occurred.';
        res.status(500).json({ message: 'Server error', error: errorMessage });
    }
};
