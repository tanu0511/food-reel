const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/auth.middleware");
const foodController = require("../controllers/food.controller");
const multer = require("multer");

const upload = multer({
    storage: multer.memoryStorage(),
})

//api/food/ [protected]
router.post("/", authMiddleware.authFoodPartnerMiddleware,
    upload.any(),
     foodController.createFood);


//GET api/food/ [protected]

router.get("/",
    authMiddleware.authUserMiddleware,
    foodController.getFoodItems
)

module.exports = router;