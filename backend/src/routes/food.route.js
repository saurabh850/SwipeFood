const express = require("express");
const foodController = require("../controllers/food.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const router = express.Router();
const multer = require("multer");

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 1024 * 1024 * 5
    }
})

router.post("/",authMiddleware.authFoodPartnerMiddleware, upload.single("video"), foodController.createFood);

router.get("/", authMiddleware.authUserMiddleware, foodController.getAllFood);

module.exports = router; 
