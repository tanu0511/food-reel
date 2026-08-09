const foodModel = require("../models/food.model");

async function createFood(req, res) {
    try {
        const name = req.body.name;
        const description = req.body.description;
        const videoFile = req.files?.video?.[0] || req.files?.file?.[0];

        if (!name || !description) {
            return res.status(400).json({
                message: "Name and description are required"
            });
        }

        if (!videoFile) {
            return res.status(400).json({
                message: "Video file is required"
            });
        }

        const food = await foodModel.create({
            name,
            vedio: videoFile.originalname,
            description
        });

        res.status(201).json({
            message: "Food created successfully",
            food: {
                id: food._id,
                name: food.name,
                vedio: food.vedio,
                description: food.description
            }
        });
    } catch (error) {
        console.error("Error creating food", error);
        res.status(500).json({
            message: "Error creating food",
            error: error.message
        });
    }
}

module.exports = {
    createFood,
};