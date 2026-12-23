
# Event Booking API

A RESTful Event Booking API built with Node.js, Express.js, TypeScript, MongoDB, and Mongoose. This API allows users to create events, view available events, and book seats with input validation and duplicate booking prevention.

## Tech Stack

<p align="left">
  <img src="https://skillicons.dev/icons?i=nodejs,express,typescript,mongodb" alt="Tech Stack" />
</p>

- **Node.js** - JavaScript runtime
- **Express.js** - Backend framework
- **TypeScript** - Type safety
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Zod** - Request validation
- **dotenv** - Environment variable management

## Features

- Create events with input validation.
- Retrieve all events.
- Book one seat for a specific event.
- Check event existence before booking.
- Prevent duplicate bookings using the same email for the same event.
- Prevent bookings when all seats are occupied.
- Track total seats and available seats.
- Handle invalid requests and server errors.

## Project Structure

```text
event-booking-api/
├── src/
│   ├── config/
│   │   └── db.ts
│   ├── models/
│   │   ├── event.model.ts
│   │   └── booking.model.ts
│   ├── controllers/
│   │   └── event.controller.ts
│   ├── routes/
│   │   └── event.route.ts
│   ├── validations/
│   │   └── event.validation.ts
│   ├── app.ts
│   └── server.ts
├── .env
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/sanjidarimi/event-api.git
```

### 2. Navigate to the Project Directory

```bash
cd event-api
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory.

```env
PORT=5000
DATABASE_URL=your_mongodb_connection_string
```

Replace `your_mongodb_connection_string` with your MongoDB connection string.

### 5. Run the Development Server

```bash
npm run dev
```

The server will start at:

```text
http://localhost:5000
```

### 6. Build for Production

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## API Endpoints

Base URL: `http://localhost:5000`

### 1. Create Event

**POST** `/api/events`

Creates a new event.

**Request Body:**

```json
{
  "title": "Tech Conference 2027",
  "date": "2027-05-20T10:00:00.000Z",
  "totalSeats": 100
}
```

### 2. Get All Events

**GET** `/api/events`

Retrieves all events, sorted by event date.

### 3. Book an Event

**POST** `/api/events/:id/book`

Books one seat for a specific event.

**Request Body:**

```json
{
  "name": "John Doe",
  "email": "john@example.com"
}
```

Replace `:id` with the actual event ID.

### Response Status Codes

| Status Code | Description |
|---|---|
| 201 | Resource created / Booking successful |
| 200 | Request successful |
| 400 | Invalid input or duplicate booking |
| 404 | Event not found |
| 409 | No available seats |
| 500 | Internal server error |

## Business Rules

1. Each event must have a title, date, and total seat count.
2. Event dates must be valid future dates.
3. Total seats must be a positive integer.
4. Each booking reserves exactly one seat.
5. The same email cannot book the same event more than once.
6. A booking cannot be made if the event does not exist.
7. Bookings are not allowed when all seats are occupied.

## Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Server port |
| `DATABASE_URL` | MongoDB connection string |

**Note:** Never commit your `.env` file or expose your database credentials.

## Author

Developed as a backend development assignment using Express.js, TypeScript, and MongoDB.
