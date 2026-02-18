const express = require("express");
const sqlBlogRoutes = require("./routes/sqlBlogRoutes");

const app = express();

app.use(express.json());
app.use("/api", sqlBlogRoutes);

app.get("/", (req, res) => {
  res.send("MySQL Blog API running");
});

module.exports = app;
