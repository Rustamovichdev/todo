const express = require("express");
const { getAllTasks, createTasks } = require("../controllers/tasks.controller");

const router = express.Router();

router.get("/tasks", getAllTasks);

router.post("/tasks", createTasks);
module.exports = router;
