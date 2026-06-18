import dotenv from "dotenv";
dotenv.config();
console.log("INDEX EMAIL:", process.env.EMAIL);
console.log("INDEX APP_PASSWORD:", process.env.APP_PASSWORD ? "FOUND" : "MISSING");
import connectDB from "./src/db/index.js";
import { app } from "./app.js";
connectDB()
  .then(() => {
    app.listen(process.env.PORT || 5000, () => {
      console.log(
        `Server running on port ${process.env.PORT}`
      );
    });
  })
  .catch((err) => {
    console.log("MongoDB Error", err);
  });