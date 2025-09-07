const client = require("./client");
const express = require("express");
const bodyParser = require("body-parser");

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

app.get("/", (req, res) => {
  client.getAll(null, (err, data) => {
    if (err) {
      console.error("gRPC error:", err);
      return res.status(500).send("Something went wrong");
    }
    res.json(data.customers || []);
  });
});

app.post("/create", (req, res) => {
  const newCustomer = {
    id: req.body.id,
    name: req.body.name,
    age: req.body.age,
    address: req.body.address,
  };

  client.insert(newCustomer, (err, data) => {
    if (err) {
      console.error("gRPC insert error:", err);
      return res.status(500).send("Failed to create customer");
    }
    res.json(data);
  });
});

app.post("/update", (req, res) => {
  const updatedCustomer = req.body;
  client.update(updatedCustomer, (err, data) => {
    if (err) return res.status(500).send(err);
    res.json(data);
  });
});

app.post("/remove", (req, res) => {
  const { id } = req.body;
  client.remove({ id }, (err, data) => {
    if (err) return res.status(500).send(err);
    res.json(data);
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Express server running on http://localhost:${PORT}`);
});
