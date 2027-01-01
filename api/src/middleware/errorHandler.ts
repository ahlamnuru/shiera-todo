import type { Request, Response, NextFunction } from "express";
import { HttpError } from "../errors.ts";

export default function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (err instanceof HttpError) {
    const body: { error: string; details?: unknown } = { error: err.message };
    if (err.details) body.details = err.details;
    res.status(err.status).json(body);
    return;
  }

  if (
    typeof err === "object" &&
    err !== null &&
    "type" in err &&
    err.type === "entity.parse.failed"
  ) {
    res.status(400).json({ error: "Invalid JSON in request body" });
    return;
  }

  console.error(err);
  res.status(500).json({ error: "Internal server error" });
}