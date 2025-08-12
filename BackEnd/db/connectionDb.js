import mongoose from "mongoose";

const connectionDB = async (url) => {
    try {
        await mongoose.connect(url)
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.log(`MongoDb connection Error, message: ${error}`);
        process.exit(1)
    }
};

export default connectionDB;
