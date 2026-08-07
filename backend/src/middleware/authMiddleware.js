const jwt = require("jsonwebtoken");

const authMiddleware = async (req, res, next) => {

    try {

        const tokenHeader = req.header("Authorization");

        if (!tokenHeader) {
            return res.status(401).json({
                success: false,
                message: "Access Denied"
            });
        }

        const token = tokenHeader.startsWith("Bearer ") ? tokenHeader.slice(7) : tokenHeader;
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;

        next();

    } catch (error) {

        return res.status(401).json({
            success: false,
            message: "Invalid Token"
        });

    }

};

module.exports = authMiddleware;