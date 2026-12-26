import "dotenv/config";
import { Redis } from "@upstash/redis";

// Initialize Redis client
export const redis = Redis.fromEnv();

// Check Redis connection
export const connectRedis = async(): Promise<void> => {
    try{
        const response = await redis.ping();

        console.log("Redis connected successfully:", response);
    } catch (error) {
        console.error("Redis connection failed:", error);
        throw error;
    }
};