const Event = require("../models/Event");
const Booking = require("../models/Booking");

// Create Event (Organizer)
exports.createEvent = async (req, res) => {
  try {
    const { title, description, date, location, totalTickets } = req.body;

    const event = await Event.create({
      title,
      description,
      date,
      location,
      totalTickets,
      availableTickets: totalTickets,
      createdBy: req.user._id
    });

    res.status(201).json(event);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get All Events (Public)
exports.getEvents = async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Update Event (Organizer)
exports.updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    if (event.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not your event" });
    }

    Object.assign(event, req.body);
    await event.save();

    // 🔔 Background Task 2 (console simulation for now)
// 🔔 Background Task 2 (async simulation)
setImmediate(async () => {
  const bookings = await Booking.find({ event: event._id }).populate("customer");

  bookings.forEach(b => {
    console.log(`📢 Notified ${b.customer.email} about update to ${event.title}`);
  });
});


    res.json(event);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
