import { z } from "zod";

export const createEventValidationSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must be at least 3 characters"),

  date: z
    .string()
    .datetime({ message: "Invalid date format" })
    .refine(
      (value) => new Date(value).getTime() > Date.now(),
      "Event date must be in the future"
    ),

  totalSeats: z
    .number()
    .int("Total seats must be an integer")
    .min(1, "Total seats must be at least 1"),
});

export type CreateEventInput = z.infer<
  typeof createEventValidationSchema
>;