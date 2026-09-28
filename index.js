require("dotenv").config();

const express = require("express");
const cors = require("cors");
const routes = require("./routes");

const crudServer = express();
require("./connection");

// Middleware
crudServer.use(cors());
crudServer.use(express.json());
crudServer.use(routes);

const PORT =4000;

crudServer.listen(PORT, () => {
  console.log(`crudServer is running on port ${PORT}`);
});

crudServer.get("/", (req, res) => {
  res.send("crudServer to TechDesk API");
});