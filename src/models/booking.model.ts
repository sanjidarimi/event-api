import mongoose, { Schema, Document } from "mongoose";

export interface IBooking extends Document {
  event: mongoose.Types.ObjectId;
  name: string;
  email: string;
}

const bookingSchema = new Schema<IBooking>(
  {
    event: {
      type: Schema.Types.ObjectId,
      ref: "Event",
      required: [true, "Event ID is required"],
    },

    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Prevent duplicate booking by the same email for the same event.
bookingSchema.index(
  { event: 1, email: 1 },
  { unique: true }
);

const Booking = mongoose.model<IBooking>("Booking", bookingSchema);

export default Booking;