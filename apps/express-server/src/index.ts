import express from "express";
const server = express();
import { config } from "dotenv";
config();
const port = process.env.PORT;

server.get("/testing", (req, res) => {
  res.json({ message: "server running" });
});
server.listen(port, async () => {
  console.log("server running on port ", port);
});
