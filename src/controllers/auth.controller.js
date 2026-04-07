const users = require("../data/users.data");
const { v4: uuid4v } = require("uuid");
const bcrypt = require("bcryptjs");
const { generatsiyaToken } = require("../utils/jwt");

const registerController = async (req, res) => {
    const { username, email, password } = req.body;

    const user = users.find((item) => item.email === email);

    if (user) {
        res.status(401).json({
            success: false,
            message: "Tizimda mavjud",
        });
    }
    const hashPassword = await bcrypt.hash(password, 10);

    const newUser = {
        id: uuid4v(), //"8dfjfv6789dsfb87dfdsbfcds87fbds"
        username: username,
        email: email,
        password: hashPassword,
        createAt: new Date().toISOString(),
    };

    users.push(newUser);

    const token = generatsiyaToken({
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
    });

    res.status(201).json({
        success: true,
        message: "Ro'yhatdan o'tildi",
        data: {
            token,
            user: {
                id: newUser.id,
                username: newUser.username,
                email: newUser.email,
            },
        },
    });
};

const loginController = async (req, res) => {
    const { email, password } = req.body;

    const user = users.find((item) => item.email === email);

    if (!user) {
        res.status(401).json({
            success: false,
            message: "Ro'yhatdan o'tmagan",
        });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        res.status(401).json({
            success: false,
            message: "Login yoki parol xato",
        });
    }

    const token = generatsiyaToken({
        id: user.id,
        username: user.username,
        email: user.email,
    });

    res.status(201).json({
        success: true,
        message: "Kirish success",
        data: {
            token,
            user: { id: user.id, username: user.username, email: user.email },
        },
    });
};

module.exports = { registerController, loginController };
