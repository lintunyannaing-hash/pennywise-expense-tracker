import { redis } from "../config/redis.ts";

// Keep all Pennywise keys inside their own namespace
const REDIS_PREFIX = "pennywise";

const getRedisKey = (key: string): string => {
    return `${REDIS_PREFIX}:${key}`;
};

// SET: Store data in Redis
export const setRedis = async<T>(
    key: string,
    value: T,
    ttlSeconds?: number 
) => {
    const redisKey = getRedisKey(key);

    if(ttlSeconds !== undefined) {
        if(!Number.isInteger(ttlSeconds) || ttlSeconds <= 0) {
            throw new Error("TTL must be a positive integer");
        }

        return await redis.set(redisKey, value, {
            ex: ttlSeconds,
        });
    }

    return await redis.set(redisKey, value);
};

// GET: Retrive data from Redis
export const getRedis = async<T>(
    key: string
): Promise<T | null> => {
    const redisKey = getRedisKey(key);

    return await redis.get<T>(redisKey);
};

// DELETE: Remove data from Redis
export const deleteRedis = async (
    key: string
): Promise<number> => {
    const redisKey = getRedisKey(key);

    return await redis.del(redisKey);
};

// EXISTS: Check whether a key exists
export const existsRedis = async (
    key: string
): Promise<boolean> => {
    const redisKey = getRedisKey(key);

    const result = await redis.exists(redisKey);

    return result > 0;
};

// EXPIRE: Update the expiration time
export const expireRedis = async (
    key: string,
    ttlSeconds: number
): Promise<boolean> => {
    if(!Number.isInteger(ttlSeconds) || ttlSeconds <= 0) {
        throw new Error("TTL must be a positive integer");
    }

    const redisKey = getRedisKey(key);

    const result = await redis.expire(redisKey, ttlSeconds);

    return result > 0;
}