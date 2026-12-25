import express from "express";
import { createServer } from "node:http";
import { httpServerHandler } from "cloudflare:node";
import { env } from "cloudflare:workers";

const app = express();
app.use(express.json());

const items = [
  { id: 1, title: "เขียนเรียงความภาษาไทย", done: false },
  { id: 2, title: "ทำแบบฝึกหัดภาษาอังกฤษ", done: false },
  { id: 3, title: "เตรียมสไลด์นำเสนอประวัติศาสตร์", done: false },
];
let nextId = 4;

app.get("/api/items", (req, res) => {
  res.json(items);
});

app.post("/api/items", (req, res) => {
  const title = typeof req.body?.title === "string" ? req.body.title.trim() : "";
  if (title === "") return res.status(400).json({ error: "กรุณากรอกชื่อการบ้าน" });

  const item = { id: nextId++, title, done: false };
  items.push(item);
  res.status(201).json(item);
});

app.put("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = items.find((item) => item.id === id);
  if (!item) return res.status(404).json({ error: "ไม่พบรายการ" });

  if (req.body?.title !== undefined) {
    const title = typeof req.body.title === "string" ? req.body.title.trim() : "";
    if (title === "") return res.status(400).json({ error: "กรุณากรอกชื่อการบ้าน" });
    item.title = title;
  }
  if (typeof req.body?.done === "boolean") item.done = req.body.done;

  res.json(item);
});

app.delete("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return res.status(404).json({ error: "ไม่พบรายการ" });

  items.splice(index, 1);
  res.status(204).end();
});

createServer(app).listen(8080);
export default httpServerHandler({ port: 8080 });
