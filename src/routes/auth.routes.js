const express = require("express");
const { createUsers, getUsers } = require("../controllers/auth.controller");

const router = express.Router();

router.post("/create", createUsers);
router.get("/get", getUsers);

module.exports = router;
