import express from "express";
import cors from "cors";
import todosRouter from "./routes/todos.ts";
import errorHandler from "./middleware/errorHandler.ts";

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL }));

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/todos", todosRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.use(errorHandler);

export default app;