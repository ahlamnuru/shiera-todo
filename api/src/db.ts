import { readFile, writeFile, mkdir, rename } from "node:fs/promises";
import path from "node:path";

const file = process.env.DATA_FILE ?? "data/db.json";

export type Priority = "low" | "medium" | "high";
export type Color = "violet" | "blue" | "green" | "amber" | "rose";

export type Todo = {
  id: number;
  title: string;
  notes: string;
  completed: boolean;
  priority: Priority;
  dueDate: string | null;
  listId: number | null;
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
};

export type List = {
  id: number;
  name: string;
  color: Color;
  createdAt: string;
};

type Db = {
  nextTodoId: number;
  nextListId: number;
  todos: Todo[];
  lists: List[];
};

export const db: Db = {
  nextTodoId: 1,
  nextListId: 1,
  todos: [],
  lists: [],
};

export async function load(): Promise<void> {
  try {
    const text = await readFile(file, "utf8");
    Object.assign(db, JSON.parse(text));
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code !== "ENOENT") throw err;
  }
}

let queue: Promise<void> = Promise.resolve();

export function save(): Promise<void> {
  const write = async () => {
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file + ".tmp", JSON.stringify(db, null, 2));
    await rename(file + ".tmp", file);
  };
  queue = queue.then(write, write);
  return queue;
}