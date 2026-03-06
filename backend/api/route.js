const express = require("express");
const router = express.Router();

const {
  getAllVehicles,
  getVehicleHistory
} = require('../contoller/Vehicle');

router.get("/", getAllVehicles);
router.put("/:imei/location", getVehicleHistory);

module.exports = router;