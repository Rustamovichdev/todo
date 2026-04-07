const jwt = require("jsonwebtoken");

const generatsiyaToken = (user) => {
    return jwt.sign(user, process.env.SECURITY_KEY, { expiresIn: "1h" });
};

// "ehvbsdkvbbfwsbvksbvksfbv siubvsdkpvbfskbvs sqjobfvdsk"

const verifyToken = (token) => {
    return jwt.verify(token, process.env.SECURITY_KEY);
};

// "ksgfjosdfvdsj"   {user:"Shohruh",email:"bfsd"}

module.exports = { generatsiyaToken, verifyToken };
