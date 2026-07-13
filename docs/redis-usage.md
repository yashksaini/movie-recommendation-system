# Redis Setup & Caching Guide

# Why Redis?

Without Redis:

```text
Frontend
   ↓
Backend
   ↓
OMDB API
   ↓
Response
```

Every request hits OMDB.

Problems:

- Slower responses
- Repeated API calls
- API rate limits
- Unnecessary external requests

---

With Redis:

```text
Frontend
   ↓
Backend
   ↓
Redis Check
   ↓
Cache Hit?
 ┌───────┴────────┐
 │                │
Yes              No
 │                │
Return Cache    OMDB API
                  ↓
             Store in Redis
                  ↓
             Return Response
```

Benefits:

- Faster responses
- Reduced API calls
- Better scalability
- Improved performance

---

# Installation

```bash
npm install redis
```

---

# Environment Variables

```env
REDIS_URL=redis://default:<password>@<host>:<port>
```

Example:

```env
REDIS_URL=redis://default:abc123@redis-12345.redis-cloud.com:12345
```

---

# Redis Connection

## src/config/redis.ts

```ts
import { createClient } from "redis";

export const redisClient = createClient({
  url: process.env.REDIS_URL,
});

redisClient.on("connect", () => {
  console.log("✅ Redis Connected");
});

redisClient.on("error", (error) => {
  console.error("Redis Error:", error);
});
```

---

# Server Startup

```ts
import { redisClient } from "./config/redis";

const startServer = async () => {
  try {
    await connectDB();

    await redisClient.connect();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error(error);
  }
};

startServer();
```

---

# Redis Service

## src/services/redis.service.ts

```ts
import { redisClient } from "../config/redis";

export class RedisService {
  static async get<T>(key: string): Promise<T | null> {
    const data = await redisClient.get(key);

    if (!data) {
      return null;
    }

    return JSON.parse(data) as T;
  }

  static async set(
    key: string,
    value: unknown,
    ttlSeconds?: number,
  ): Promise<void> {
    const serializedValue = JSON.stringify(value);

    if (ttlSeconds) {
      await redisClient.set(key, serializedValue, {
        EX: ttlSeconds,
      });

      return;
    }

    await redisClient.set(key, serializedValue);
  }

  static async delete(key: string): Promise<void> {
    await redisClient.del(key);
  }

  static async exists(key: string): Promise<boolean> {
    const exists = await redisClient.exists(key);

    return exists === 1;
  }

  static async ttl(key: string): Promise<number> {
    return redisClient.ttl(key);
  }
}
```

---

# Cache Keys

Create reusable cache keys.

## src/utils/cache-keys.ts

```ts
export const CacheKeys = {
  movieSearch: (query: string) => `movie-search:${query.toLowerCase()}`,

  movieDetails: (imdbId: string) => `movie-details:${imdbId}`,
};
```

Examples:

```text
movie-search:batman

movie-search:avengers

movie-details:tt0372784
```

---

# Basic Redis Usage

## Store Data

```ts
await RedisService.set("movie:batman", movieData, 3600);
```

---

## Get Data

```ts
const movie = await RedisService.get<Movie>("movie:batman");
```

---

## Delete Data

```ts
await RedisService.delete("movie:batman");
```

---

## Check Existence

```ts
const exists = await RedisService.exists("movie:batman");
```

---

## Check TTL

```ts
const ttl = await RedisService.ttl("movie:batman");
```

---

# Movie Search Caching

## Service Flow

```text
Movie Search Request
        ↓
Create Cache Key
        ↓
Check Redis
        ↓
Cache Hit?
 ┌───────┴────────┐
 │                │
Yes              No
 │                │
Return Cache    OMDB API
                  ↓
             Save Cache
                  ↓
             Return Response
```

---

## Example

```ts
export const searchMovies = async (query: string) => {
  const cacheKey = CacheKeys.movieSearch(query);

  const cachedData = await RedisService.get(cacheKey);

  if (cachedData) {
    console.log("CACHE HIT");

    return cachedData;
  }

  console.log("CACHE MISS");

  const response = await axios.get("OMDB_API_URL");

  await RedisService.set(cacheKey, response.data, 3600);

  return response.data;
};
```

---

# Cache Hit vs Cache Miss

## Cache Miss

```text
User searches Batman
       ↓
Redis ❌
       ↓
OMDB API
       ↓
Store in Redis
       ↓
Response
```

Console:

```text
CACHE MISS
```

---

## Cache Hit

```text
User searches Batman
       ↓
Redis ✅
       ↓
Response
```

Console:

```text
CACHE HIT
```

---

# TTL (Time To Live)

TTL controls how long data remains in Redis.

Example:

```ts
await RedisService.set(key, data, 3600);
```

Meaning:

```text
3600 Seconds
=
1 Hour
```

After 1 hour Redis automatically removes the key.

---

# Recommended TTL

## Search Results

```text
1 Hour
3600 Seconds
```

```ts
await RedisService.set(key, data, 3600);
```

---

## Movie Details

```text
24 Hours
86400 Seconds
```

```ts
await RedisService.set(key, data, 86400);
```

---

# Architecture

```text
Controller
    ↓
Movie Service
    ↓
Redis Service
    ↓
Redis Cloud
```

Responsibilities:

### Controller

- Handle HTTP requests
- Return responses

### Movie Service

- OMDB business logic
- Search movies
- Get movie details

### Redis Service

- Get cache
- Set cache
- Delete cache
- TTL handling

### Redis Cloud

- Stores cached data
- Improves performance

---

Difference in response time with or without redis

```ts
2026-07-13T13:24:43.549Z GET 200 /api/movie/tt0372784  693.280 ms (User 1)
2026-07-13T13:24:43.592Z GET 304 /api/movie/tt0372784  42.675 ms (User 2)

```

# Key Concepts Learned

- Redis Cloud Setup
- Redis Connection
- Redis Service Layer
- Cache Keys
- Cache Hit
- Cache Miss
- JSON Serialization
- TTL (Time To Live)
- Search Caching
- Movie Details Caching
- Performance Optimization
