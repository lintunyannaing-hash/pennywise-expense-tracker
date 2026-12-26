import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

// import Redis
import { connectRedis } from "./config/redis.ts";
import { apiRateLimiter } from "./middleware/rateLimiter.ts";

// import routes
import dashboardRoutes from "./routes/dashboardRoutes.ts";
import transactionRoutes from "./routes/transactionRoutes.ts";
import budgetRoutes from "./routes/budgetsRoutes.ts"
import {connectDB} from "./config/db.ts";


// Temporary Testing Endpoin
import {
    setRedis,
    getRedis,
    existsRedis,
    deleteRedis,
} from "./utils/redisOperation.ts";

dotenv.config();

const app = express();
console.log("PENNYWISE SERVER INITIALIZING...");
app.use((req, res, next) => {
    console.log("INCOMING REQUEST:", req.method, req.originalUrl);
    next();
});

// Security Middleware
app.use(helmet());

// Allow frontend URL to accept DB (Cross-Origin-Resource-Sharing)
app.use(cors({
    origin: process.env.CLIENT_URL,
}));

// Parse JSON requests
app.use(express.json());

app.use(morgan("dev"));

// Testing
console.log("REGISTERING REDIS TEST ROUTE...");
app.use("/api", apiRateLimiter);


app.get("/api/redis-test", async (req, res) => {
    try{
        const key ="test";
        console.log("Redis test reached!");
        // 1. Store data
        await setRedis(key, {
            message: "Hello Pennywise",
        }, 60);

        // 2. Retrive data
        const data = await getRedis<{ message: string }>(key);

        // 3. Check whether the key exists
        const exists = await existsRedis(key);

        // 4. Delete the key
        await deleteRedis(key);

        res.status(200).json({
            success: true,
            message: "Redis operations completed!",
            data,
            exists,
        });
    } catch (error) {
        console.error("Redis test failed:", error);

        res.status(500).json({
            success: false,
            message: "Redis operations failed",
        });
    }
});

// Apply rate limiting to all API endpoints

app.use("/api/dashboard", dashboardRoutes);
app.use("/api/transaction", transactionRoutes);
app.use("/api/budget", budgetRoutes);


// Start Server only after connecting to MongoDB
const startServer = async (): Promise<void> => {
    try{
        // Connect to Redis
        await connectRedis();

        const PORT = process.env.PORT || 5000;
        await connectDB().then(() => {
            app.listen(PORT, () => {
                console.log(`Pennywise server is running on port ${PORT}`);
            });
        });

    } catch (error) {
        console.error("Failed to start serve:", error);
        process.exit(1);
    }
};

startServer();
