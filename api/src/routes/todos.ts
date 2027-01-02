//bring in wt  I need : Router from express and db 

import { Router } from "express";
import { db } from "../db.ts";

const router = Router();

router.get("/", (req, res) => {
  res.json(db.todos);
});

export default router;