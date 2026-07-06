const express = require("express");
const cors = require("cors");

const healthRoutes = require("./routes/healthRoutes");
const prRoutes = require("./routes/prRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/health", healthRoutes);
app.use("/api", prRoutes);

module.exports = app;