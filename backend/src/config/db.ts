import mongoose from "mongoose";

export interface DB {
    connectDB: () => Promise<void>;
};

const connectDB = async(): Promise<void> => {
    const URI = process.env.MONGO_URI;

    if(!URI) {
        console.error("MongoDB connection failed: MONGO_URI is not defined");
        process.exit(1);
    }

    try{
        const connection = await mongoose.connect(URI);

        console.log(
            `MongoDB connected: ${connection.connection.host}`
        );
    } catch (error) {
        console.error("MongoDB connection failed:", error);
        process.exit(1);
    }
};

export {connectDB};