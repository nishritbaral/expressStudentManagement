import app from "./app.js";
import { checkDatabase } from "./connectDB/connect.DB.js";

await checkDatabase();

const PORT: number = 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`App is listening on PORT ${PORT}`);
  console.log(`http://localhost:${PORT}`);
});
