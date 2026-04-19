const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    console.log("HEADER:", authHeader); 

    if (!authHeader) {
        return res.status(401).json("No token");
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, "mysecretkey");
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json("Invalid token");
    }
};

module.exports = verifyToken;