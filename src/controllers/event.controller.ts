import { Request, Response } from "express";
import Event from "../models/event.model";
import { createEventValidationSchema } from "../validation/event.validation";

// Create Event
export const createEvent = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    // Validate request body
    const validationResult = createEventValidationSchema.safeParse(
      req.body
    );

    if (!validationResult.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validationResult.error.flatten().fieldErrors,
      });
      return;
    }

    const { title, date, totalSeats } = validationResult.data;

    // Create event
    const event = await Event.create({
      title,
      date: new Date(date),
      totalSeats,
      availableSeats: totalSeats,
    });

    res.status(201).json({
      success: true,
      message: "Event created successfully",
      data: event,
    });
  } catch (error) {
    console.error("Create event error:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// Get All Events
export const getAllEvents = async (
  _req: Request,
  res: Response
): Promise<void> => {
  try {
    const events = await Event.find().sort({ date: 1 });

    res.status(200).json({
      success: true,
      message: "Events retrieved successfully",
      total: events.length,
      data: events,
    });
  } catch (error) {
    console.error("Get events error:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};