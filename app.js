const express = require("express");
const app = express();
const port = process.env.PORT || 3001;

let cards =[];



app.use(express.json());

app.get("/cards", (req, res) =>{ res.json(cards)});

app.post("/cards", (req, res) => {
  const {idUsuario, id, nomeTitular, finalNumero, bandeira, validade, limite, template,bloqueado } = req.body;
  cards.push({idUsuario, id, nomeTitular, finalNumero, bandeira, validade, limite, template, bloqueado });
  res.json({ message: "Card added successfully" });
});


app.post("/cards/:id/block", (req, res) => {
  const { id } = req.params;
  const {idUsuario} = req.body;
  cards = cards.map((card) => {
    if (card.idUsuario = idUsuario && card.id == id) {
      card.bloqueado = true;
    }
    return card;
  });
  res.json({ message: "Card blocked successfully" });
});

app.post("/cards/:id/unblock", (req, res) => {
  const { id } = req.params;
  const {idUsuario} = req.body;
  cards = cards.map((card) => {
    if (card.idUsuario = idUsuario && card.id == id ) {
      card.bloqueado = false;
    }
    return card;
  });
  res.json({ message: "Card unblocked successfully" });
});

const server = app.listen(port, () => console.log(`Example app listening on port ${port}!`));

server.keepAliveTimeout = 120 * 1000;
server.headersTimeout = 120 * 1000;
