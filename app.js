import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { Card } from "./Card.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(express.json());

const connectToDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, { family: 4 ,dbName: 'ProjetoAndroid'});
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  } 
};

connectToDatabase();

app.get("/cards", async (req, res) => {
  try {
    const cards = await Card.find();
    res.json(cards);
  } catch (error) {
    console.error("Error fetching cards:", error);
    res.status(500).json({ message: "Error fetching cards" });
  }
});

app.get("/cards/:idUsuario", async (req, res) => {
  try {
    const cards = await Card.find({ idUsuario: req.params.idUsuario });
    res.json(cards);
  } catch (error) {
    console.error("Error fetching cards:", error);
    res.status(500).json({ message: "Error fetching cards" });
  }
});

app.post("/cards", async (req, res) => {
  console.log("Received card data:", req.body);
  try {
    const novoCard = await Card.create(req.body);
    res.json({ message: "Card added successfully" });
  } catch (error) {
    console.error("Error adding card:", error);
    res.status(500).json({ message: "Error adding card" });
  }
});


const updateCardBloqueado = async (id, idUsuario, bloqueado) => {
  return await Card.findOneAndUpdate(
    { id, idUsuario },
    { bloqueado },
    { new: true }
  );
};

app.post("/cards/block", async (req, res) => {
  const { id, idUsuario } = req.body;
  try {
    const result = await updateCardBloqueado(id, idUsuario, true);
    if (!result) return res.status(404).json({ message: "Card not found" });
    res.json({ message: "Card blocked successfully" });
  } catch (error) {
    console.error("Error blocking card:", error);
    res.status(500).json({ message: "Error blocking card" });
  }
});

app.post("/cards/unblock", async (req, res) => {
  const { id, idUsuario } = req.body;
  try {
    const result = await updateCardBloqueado(id, idUsuario, false);
    if (!result) return res.status(404).json({ message: "Card not found" });
    res.json({ message: "Card unblocked successfully" });
  } catch (error) {
    console.error("Error unblocking card:", error);
    res.status(500).json({ message: "Error unblocking card" });
  }
});

app.delete("/cards", async (req, res) => {
  const { id, idUsuario } = req.body;
  try {
    const result = await Card.findOneAndDelete({ id, idUsuario });
    if (!result) return res.status(404).json({ message: "Card not found" });
    res.json({ message: "Card deleted successfully" });
  } catch (error) {
    console.error("Error deleting card:", error);
    res.status(500).json({ message: "Error deleting card" });
  }
});

app.put("/cards", async (req, res) => {
  const { id, idUsuario, ...updateFields } = req.body;
  try {
    const result = await Card.findOneAndUpdate(
      { id, idUsuario },
      updateFields,
      { new: true }
    );
    if (!result) return res.status(404).json({ message: "Card not found" });
    res.json({ message: "Card updated successfully", card: result });
  } catch (error) {
    console.error("Error updating card:", error);
    res.status(500).json({ message: "Error updating card" });
  }
});

const server = app.listen(port, () => console.log(`Example app listening on port ${port}!`));

server.keepAliveTimeout = 120 * 1000;
server.headersTimeout = 120 * 1000;