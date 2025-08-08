const express = require("express");
const app = express();
const data = require("../API-REST/data.json");
app.use(express.json());

/*
    Verbos HTTP -> Importantes para o resource
    GET -> Recebe dados de um Resource
    POST -> Envia dados de um Resource
    PUT -> Atualiza dados de um Resource
    DELETE -> Delete dados de um Resource

    http://localhost/clientes <- esse e nosso resource
*/

app.get("/clients", (req, res) => {
  res.json(data);
});
app.get("/clients/:id", (req, res) => {
  const { id } = req.params;
  const client = data.find((cli) => cli.id == id);

  if (!client) return res.status(204).json();
  res.json(client);
});
app.post("/clients", (req, res) => {
  const { name, email } = req.body;

  res.json({ name, email });
});
app.put("/clients/:id", (req, res) => {
  const { id } = req.params;
  const client = data.find((cli) => cli.id == id);
  if (!client) return res.status(204).json();

  const { name } = req.body;
  client.name = name;
  res.json(client);
});
app.delete("/clients/:id", (req, res) => {
  const { id } = req.params;
  const clientFilter = data.filter((client) => client.id != id);

  res.json(clientFilter);
});

app.listen(3000, () => {
  console.log(`Server ON`);
});
