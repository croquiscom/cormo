---
'cormo': major
'cormo-graphql': major
---

Publish as ES modules only and require Node.js 22.15 or later.

- The CommonJS build (`lib/cjs`) is removed. CommonJS code can still load the packages with `require()` on Node.js versions that support `require(esm)`.
- `cormo check-schemas -r <module>` loads ES modules as well as CommonJS modules.
