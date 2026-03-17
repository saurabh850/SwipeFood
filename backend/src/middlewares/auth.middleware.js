const foodPartnerModel = require("../models/foodpartner.model");
const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");

async function authFoodPartnerMiddleware(req, res, next) {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
    if (!token) {
        return res.status(401).json({ message: "Unauthorized, Please login first" });
    }
    try {
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        const foodPartner = await foodPartnerModel.findById(decodedToken.id);
        if (!foodPartner) {
            return res.status(401).json({ message: "Unauthorized" });
        }
        req.foodPartner = foodPartner;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Unauthorized" });
    }
}

async function authUserMiddleware(req, res, next) {
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({ message: "Unauthorized, Please login first" });
    }
    try {
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        const user = await userModel.findById(decodedToken.id);
        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Unauthorized" });
    }

}




module.exports = {
    authFoodPartnerMiddleware,
    authUserMiddleware
};