# cormo-graphql

## 3.1.0

### Minor Changes

- 2702bec: Update `@croquiscom/crary-graphql` to 3, published as ES modules only.

### Patch Changes

- Updated dependencies [225aa2a]
  - cormo@3.0.1

## 3.0.0

### Major Changes

- 336d597: Publish as ES modules only and require Node.js 22.15 or later.
  
  - The CommonJS build (`lib/cjs`) is removed. CommonJS code can still load the packages with `require()` on Node.js versions that support `require(esm)`.
  - `cormo check-schemas -r <module>` loads ES modules as well as CommonJS modules.
- 8c0eadd: `graphql` is now a peer dependency (`^16.0.0 || ^17.0.0`): install it in your project. `@croquiscom/crary-graphql` is updated to 2, which supports graphql 17.

### Patch Changes

- Updated dependencies [8c0eadd]
- Updated dependencies [336d597]
  - cormo@3.0.0

## 2.3.0

### Minor Changes

- 089813e: update dependencies

## 2.2.0

### Minor Changes

- 3108621: Adopt changesets
