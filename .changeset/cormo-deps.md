---
'cormo': minor
---

Update `chalk` to 6 and `ioredis` to 6 (used by the Redis adapter and `redis_cache`). ioredis 6 uses RESP3 when the Redis server supports it and falls back to RESP2 otherwise.
