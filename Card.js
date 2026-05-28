import mongoose from "mongoose";

const cardSchema = new mongoose.Schema({
  idUsuario: String,
  id: Number,
  nomeTitular: String,
  finalNumero: String,
  bandeira: String,
  validade: String,
  limite: Number,
  template: String,
  bloqueado: String,
});

export const Card = mongoose.model('cards', cardSchema);
