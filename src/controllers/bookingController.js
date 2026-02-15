const Booking = require("../models/Booking");
const Event = require("../models/Event");

// Book Tickets (Customer)
exports.createBooking = async (req, res) => {
  try {
    const { eventId, quantity } = req.body;

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    if (event.availableTickets < quantity) {
      return res.status(400).json({ message: "Not enough tickets available" });
    }

    event.availableTickets -= quantity;
    await event.save();

    const booking = await Booking.create({
      event: eventId,
      customer: req.user._id,
      quantity
    });

    // 🔔 Background Task 1 (console simulation for now)
    setImmediate(() => {
  console.log(`📧 Booking confirmation sent to ${req.user.email} for ${event.title}`);
});

    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get My Bookings (Customer)
exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ customer: req.user._id })
      .populate("event");

    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
