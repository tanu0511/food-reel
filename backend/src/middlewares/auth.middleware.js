const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");

async function authFoodPartnerMiddleware(req, res, next) {
    const token = req.cookies?.token || req.headers?.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            message: "PLEASE LOGIN FIRST"
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.foodPartnerId = decoded.id;
        req.foodPartner = { _id: decoded.id };
        next();
    } catch (error) {
        console.error("Error verifying token", error);
        return res.status(401).json({
            message: "Invalid token"
        });
    }
}

async function authUserMiddleware(req, res, next) {
    const token = req.cookies?.token || req.headers?.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            message: "PLEASE LOGIN FIRST"
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.id;
        next();
    } catch (error) {
        console.error("Error verifying token", error);
        return res.status(401).json({
            message: "Invalid token"
        });
    }
}

module.exports = {
    authFoodPartnerMiddleware,
    authUserMiddleware
};