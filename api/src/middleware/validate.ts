import type { Request, Response, NextFunction } from "express";
import { HttpError } from "../errors.ts";

export function validateTodo(req: Request, res: Response, next: NextFunction) {
  const { title, completed } = req.body;

  if (typeof title !== "string" || title.trim() === "") {
    return next(new HttpError(400, "Title is required and must be a non-empty string"));
  }

  if (completed !== undefined && typeof completed !== "boolean") {
    return next(new HttpError(400, "Completed must be a boolean"));
  }

  next();
}