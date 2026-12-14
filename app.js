import foodsRouter from "./router/index.js";
import express from "express";
import cors from "cors";
const app = express();
const jsonFood = express.json();

app.use(cors());

app.use("/", jsonFood);
app.use("/foods", foodsRouter);

app.get("/*err", function (req, res) {
  res.status(404).json({ message: "error" });
});
app.listen(3000, () => {
  console.log("3000");
});
