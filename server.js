import express from "express";
import Routes from "./routes.js";

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/tasks", Routes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});