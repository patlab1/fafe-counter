const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");
const app = express();
const PORT = process.env.PORT || 3000;

// Counter-Status im Speicher (01–99)
let counterValue = 1; // Startwert = 1

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

// API: aktuellen Counter holen
app.get("/api/counter", (req, res) => {
  res.json({ value: counterValue });
});

// API: Counter setzen (z.B. + / -)
app.post("/api/counter", (req, res) => {
  const { action } = req.body;

  if (action === "inc") {
    if (counterValue < 99) counterValue++;
  } else if (action === "dec") {
    if (counterValue > 1) counterValue--;
  } else if (typeof req.body.value === "number") {
    let v = Math.round(req.body.value);
    if (v < 1) v = 1;
    if (v > 99) v = 99;
    counterValue = v;
  }

  res.json({ value: counterValue });
});

// Seiten ausliefern
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/counter", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "counter.html"));
});

app.listen(PORT, () => {
  console.log(`Counter läuft auf http://localhost:${PORT}`);
});

