const express = require("express");
const router = express.Router();
const { createBooking, getMyBookings } = require("../controllers/bookingController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

router.post(
  "/",
  protect,
  authorize("CUSTOMER"),
  createBooking
);

router.get(
  "/me",
  protect,
  authorize("CUSTOMER"),
  getMyBookings
);

module.exports = router;
