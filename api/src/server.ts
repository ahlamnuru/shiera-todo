import app from "./app.ts";
import { load } from "./db.ts";

const PORT = Number(process.env.PORT) || 3000;

await load();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});