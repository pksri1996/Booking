Overview

This is a backend API for an Event Booking System built using:

Node.js

Express.js

MongoDB (Mongoose)

JWT Authentication

Role-Based Authorization

The system supports two roles:

ORGANIZER → Can create and update events

CUSTOMER → Can browse events and book tickets

Background tasks are simulated asynchronously using setImmediate().

Architecture Decisions
1. JWT Authentication

Used for stateless authentication between client and server.

2. Role-Based Access Control

Middleware ensures:

Only ORGANIZER can create/update events.

Only CUSTOMER can book tickets.

3. Background Tasks

Instead of blocking API responses:

Booking confirmation runs asynchronously.

Event update notification runs asynchronously.

Console logs simulate email/notification delivery.

4. MongoDB

Used for flexible schema and easy relation handling via ObjectId references.

Project Setup
Install Dependencies
npm install

Environment Variables (.env)
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

Run Server
npm run dev

API Endpoints & Test Bodies
1️⃣ Register User

POST /api/auth/register

Register Organizer
{
  "name": "John Organizer",
  "email": "organizer@example.com",
  "password": "123456",
  "role": "ORGANIZER"
}

Register Customer
{
  "name": "Alice Customer",
  "email": "customer@example.com",
  "password": "123456",
  "role": "CUSTOMER"
}

2️⃣ Login

POST /api/auth/login

{
  "email": "organizer@example.com",
  "password": "123456"
}


Use returned token in headers:

Authorization: Bearer <token>

3️⃣ Create Event (Organizer Only)

POST /api/events

{
  "title": "Tech Conference 2026",
  "description": "A full-day tech conference with industry speakers.",
  "date": "2026-06-15T10:00:00.000Z",
  "location": "Delhi",
  "totalTickets": 100
}

4️⃣ Get All Events

GET /api/events

(No body required)

5️⃣ Update Event (Organizer Only)

PUT /api/events/:eventId

{
  "title": "Tech Conference 2026 - Updated",
  "location": "Mumbai"
}


Triggers async notification console logs for booked customers.

6️⃣ Book Tickets (Customer Only)

POST /api/bookings

{
  "eventId": "PUT_EVENT_ID_HERE",
  "quantity": 2
}


Triggers async booking confirmation console log.

7️⃣ Get My Bookings (Customer Only)

GET /api/bookings/me

(No body required)

Background Tasks
Booking Confirmation

Triggered when a booking is created.

Console Output Example:

📧 Booking confirmation sent to customer@example.com for Tech Conference 2026

Event Update Notification

Triggered when an event is updated.

Console Output Example:

📢 Notified customer@example.com about update to Tech Conference 2026

Demo Video Flow (3–4 Minutes)

Register Organizer

Login Organizer

Create Event

Register Customer

Login Customer

Book Tickets (show async console log)

Update Event (show notification logs)

Show 403 when role restriction fails

Assumptions

No payment integration.

Bookings are instantly confirmed.

Email sending is simulated via console log.

Ticket count is reduced at booking time.

Future Improvements

Real email integration

Payment gateway

Pagination for events

Swagger API documentation

Queue-based job processing (BullMQ)