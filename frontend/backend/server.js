const express = require("express");
const path = require("path");
const cors = require("cors");
const app = express();
const mongoose = require("mongoose");
require("dotenv").config();

const routeAppareil = require("./routes/appareil.route");

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Connexion à MongoDB réussie !"))
  .catch(() => console.log("Connexion à MongoDB échouée !"));

app.use(cors({ origin: "http://localhost:4200" }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public/browser")));

app.use("/api/appareils", routeAppareil);

app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, "public/browser/index.html"));
});


const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`✅ Server listening on port ${PORT}...`);
});
