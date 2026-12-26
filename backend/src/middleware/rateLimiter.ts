import { Ratelimit } from "@upstash/ratelimit";
import  type { RequestHandler } from "express";

import { redis } from "../config/redis";

// Configure the rate limiter
const ratelimit = new Ratelimit({
    redis,

    // Allow 100 requests per 15 minutes
    limiter: Ratelimit.slidingWindow(100, "15 m"),

    // Pennywise-specific Redis namespace
    prefix: "pennywise:ratelimit:api",
});

// Express rate-limiting middleware
export const apiRateLimiter: RequestHandler = async (
    req,
    res,
    next
) => {
    try{
        // Identify the client using its IP address
        const identifier = req.ip ?? "unknown";

        // Check the client's request limit
        const { success, limit, remaining, reset } =
            await ratelimit.limit(identifier);

        // Send rate-limit information in response header
        res.setHeader("X-RateLimit-Limit", limit);
        res.setHeader("X-RateLimit-Remaining", remaining);
        res.setHeader("X-RateLimit-Reset", reset);

        // Reject requests that exceed the limit
        if(!success) {
            const retryAfter = Math.max(
                1,
                Math.ceil((reset - Date.now()) / 1000)
            );

            res.setHeader("Retry-After", retryAfter);

            res.status(429).json({
                success: false,
                message: "Too many requests. Please try again later.",
                retryAfter,
            });

            return;
        }

        next();
    } catch (error) {
        console.error("Rate limiter error:", error);

        // Allow requests if Redis is temporarily unavailable
        next();
    }
}