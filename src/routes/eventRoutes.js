const express = require("express");
const router = express.Router();
const { createEvent, getEvents, updateEvent } = require("../controllers/eventController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

router.get("/", getEvents);

router.post(
  "/",
  protect,
  authorize("ORGANIZER"),
  createEvent
);

router.put(
  "/:id",
  protect,
  authorize("ORGANIZER"),
  updateEvent
);

module.exports = router;
