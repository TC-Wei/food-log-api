import express from "express";
const router = express.Router();
import { DatabaseSync } from "node:sqlite";
const db = new DatabaseSync("foods.db");

router.post("/", (req, res) => {
  const { date, name, meal } = req.body;
  if (!name) {
    return res.status(400).json({ message: "找不到名字" });
  }
  const result = db
    .prepare("INSERT INTO foods (date,name,meal) VALUES (?,?,?)")
    .run(date, name, meal);
  const newFood = {
    id: result.lastInsertRowid,
    date: date,
    name: name,
    meal: meal,
  };
  res.status(201).json(newFood);
});
router.delete("/:id", function (req, res) {
  const id = Number(req.params.id);
  const result = db.prepare("DELETE FROM foods WHERE id = ?").run(id);
  if (result.changes === 0) {
    return res.status(404).json({ message: "查無此id" });
  }
  res.status(200).json({ message: "已刪除" });
});
router.delete("/", function (req, res) {
  const result = db.prepare("DELETE FROM foods").run();
  res.status(200).json({ message: "已刪除全部" });
});

router.get("/", function (req, res) {
  const rows = db.prepare("SELECT * FROM foods").all();
  console.log("收到GET");
  res.json(rows);
});

export default router;
