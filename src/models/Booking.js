const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Event"
  },
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  quantity: Number,
  status: {
    type: String,
    default: "CONFIRMED"
  }
}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);
