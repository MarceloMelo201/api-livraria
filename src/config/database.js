import mongoose from "mongoose";

async function connectDatabase() {
    try {
        await mongoose.connect(
            "mongodb://admin:admin123@localhost:27017/minha_api?authSource=admin"
        );

        console.log("MongoDB connected!");
    } catch (error) {
        console.error("MongoDB connection error:", error);
        process.exit(1);
    }
}

export default connectDatabase;