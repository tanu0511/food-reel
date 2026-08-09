const mongoose = require("mongoose");

function connectDB() {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
        const error = new Error("Missing MONGODB_URI environment variable");
        console.error(error.message);
        return Promise.reject(error);
    }

    return mongoose.connect(uri)
    .then(() => {
        console.log("Connected to MongoDB");
    })
    .catch((err) => {
        console.error("Error connecting to MongoDB", err);
        throw err;
    });
}

module.exports = connectDB;