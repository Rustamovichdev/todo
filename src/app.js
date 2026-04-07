const express = require("express");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/auth", require("./routes/auth.routes"));
app.use("/task", require("./routes/tasks.routes"));

app.use(require("./middleware/error.middleware"));

module.exports = app;
