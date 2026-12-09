---
'cormo': major
---

Replace `ioredis` with `redis` (node-redis 6), the client the Redis project recommends, for the Redis adapter and `redis_cache`.

- `redis_cache.client` must now be a node-redis client. cormo connects it if it is not open yet.
- cormo talks RESP2 to Redis, so any Redis version keeps working.

Also update `chalk` to 6.
