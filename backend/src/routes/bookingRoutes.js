const { Router } = require('express');
const { createBooking, getBookings, deleteBooking } = require('../controllers/bookingController');

const router = Router();

router.route('/')
	.post(createBooking)
	.get(getBookings);

router.route('/:id')
	.delete(deleteBooking);

module.exports = router;
