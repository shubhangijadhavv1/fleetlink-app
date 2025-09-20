const { Router } = require('express');
const { addVehicle, findAvailableVehicles } = require('../controllers/vehicleController');

const router = Router();

router.route('/').post(addVehicle);
router.route('/available').get(findAvailableVehicles);

module.exports = router;
