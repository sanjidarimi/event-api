import express, { Application } from "express";
import router from "./routes/event.route";

const app: Application = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Event Booking API is running",
  });
});

app.use("/api/events", router);

export default app;