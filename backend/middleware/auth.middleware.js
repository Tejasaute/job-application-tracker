const jwt = require("jsonwebtoken");

function protect(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Not authorized" });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = { id: decoded.id };
        return next();
    } catch (error) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
}

function errorHandler(err, req, res, next) {
    const status = err.statusCode || 500;
    return res.status(status).json({ message: err.message || "Server error" });
}

module.exports = { protect, errorHandler };
