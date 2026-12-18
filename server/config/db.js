const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing from environment variables");
        }

        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 10000,
            socketTimeoutMS: 45000,
            connectTimeoutMS: 10000,
        });

        console.log("MongoDB Connected Successfully!");
        console.log(`Database: ${mongoose.connection.name}`);

    } catch (error) {
        console.error("MongoDB Connection Failed:", error.message);
        process.exit(1);
    }
};

// Monitor database connection events
mongoose.connection.on("disconnected", () => {
    console.warn("MongoDB Disconnected!");
});

mongoose.connection.on("reconnected", () => {
    console.log("MongoDB Reconnected Successfully!");
});

module.exports = connectDB;
