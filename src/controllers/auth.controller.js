const pool = require("../db");

const createUsers = async (req, res) => {
    const { username } = req.body;

    if (!username) {
        res.status(400).json({ message: "User kiritilmagan" });
    }

    const result = await pool.query(
        "INSERT INTO users(fullname) VALUES ($1) RETURNING *",
        [username],
    );

    res.status(200).json({
        message: "success",
        data: result.rows[0],
    });
};

const getUsers = async (req, res) => {
    const result = await pool.query("SELECT * FROM users");

    console.log(result);
    res.status(200).json({
        message: "success",
        data: result.rows,
    });
};

module.exports = { createUsers, getUsers };
