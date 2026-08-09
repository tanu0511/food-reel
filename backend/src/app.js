//create server


const express = require("express");
const cookieParser = require("cookie-parser");
const authRoutes = require("./route/auth.routes");
const foodRoutes = require("./route/food.routes");

const app = express(); //instance server

app.use(cookieParser());
app.use(express.json()); //middleware to parse JSON request bodies

app.get("/", (req, res) => {
  res.send("Hello World!");
});
app.use("/api/auth", authRoutes);
app.use("/api/food",foodRoutes);
module.exports = app;