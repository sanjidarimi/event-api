import { Router } from "express";

import {
  createEvent,
  getAllEvents,
} from "../controllers/event.controller";

const router = Router();

// Create Event
router.post("/", createEvent);

// Get All Events
router.get("/", getAllEvents);

export default router;