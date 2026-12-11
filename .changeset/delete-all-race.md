---
'cormo': patch
---

Fix `manipulate(['deleteAll'])` failing with `rejected` on adapters without `deleteAllIgnoringConstraint` (MongoDB, Redis) when models have `integrity: 'restrict'`: it now deletes through the adapter and ignores integrity, as the other adapters do.
