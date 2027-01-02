//bring in wt  I need : Router from express and db 

import { Router } from "express";
import { db } from "../db.ts";
import { HttpError } from "../errors.ts";

const router = Router();

router.get("/", (req, res) => {
  res.json(db.todos);
});

function findTodo(id: string) {
  const todo = db.todos.find((t) => t.id === Number(id));
  if (!todo) throw new HttpError(404, "Todo not found");
  return todo;
}
router.get("/:id", (req, res) => {
  const todo = findTodo(req.params.id);
  res.json(todo);
});
export default router;