import { createClient } from "redis";
import { logger } from "../utils/logger";

console.log(process.env.REDIS_URL);

export const redisClient = createClient({
  url: process.env.REDIS_URL,
});

redisClient.on("error", (err) => {
  logger.error("Redis Client Error", err);
});

redisClient.on("connect", () => {
  logger.info("✅ Redis Client Connected");
});
