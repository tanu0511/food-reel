const foodModel = require("../models/food.model");
const storageService = require("../services/storage.service");
const {v4: uuid} = require("uuid")


// async function createFood(req, res) {
//     try {
//         const name = req.body.name;
//         const description = req.body.description;
//         const uploadedFile = req.file || req.files?.find((file) => file.fieldname === "video" || file.fieldname === "file");

//         if (!name || !description) {
//             return res.status(400).json({
//                 message: "Name and description are required"
//             });
//         }

//         if (!uploadedFile?.buffer) {
//             return res.status(400).json({
//                 message: "Video file is required"
//             });
//         }

//         const fileUploadResult = await storageService.uploadFile(uploadedFile.buffer, uuid());

//         const foodItem = await foodModel.create({
//             name,
//             vedio: fileUploadResult.url || uploadedFile.originalname,
//             description,
//             foodPartner: req.foodPartnerId
//         });

//         res.status(201).json({
//             message: "Food created successfully",
//             food: foodItem
//         });
//     } catch (error) {
//         console.error("Error creating food", error);
//         res.status(500).json({
//             message: "Error creating food",
//             error: error.message
//         });
//     }
// }

async function createFood(req, res) {
    try {
        const name = req.body.name;
        const description = req.body.description;
        const uploadedFile = req.file || req.files?.find((file) => file.fieldname === "video" || file.fieldname === "file");

        if (!name || !description) {
            return res.status(400).json({
                message: "Name and description are required"
            });
        }

        if (!uploadedFile?.buffer) {
            return res.status(400).json({
                message: "Video file is required"
            });
        }

        const fileUploadResult = await storageService.uploadFile(uploadedFile.buffer, uuid());

        const foodItem = await foodModel.create({
            name,
            description,
            vedio: fileUploadResult.url || uploadedFile.originalname,
            ...(req.foodPartnerId ? { foodPartner: req.foodPartnerId } : {})
        });

        res.status(201).json({
            message: "food created successfully",
            food: {
                id: foodItem._id,
                name: foodItem.name,
                vedio: foodItem.vedio,
                description: foodItem.description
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

async function getFoodItems(req, res) {
    const foodItems = await foodModel.find({})
    res.status(200).json({
        message: "Food items retrieved successfully",
        foodItems
    });
}
module.exports = {
    createFood,
    getFoodItems
};