# cormo

## 2.11.0

### Minor Changes

- b75f552: Add the `allowPublicKeyRetrieval` and `serverPublicKey` MySQL adapter settings, passed to mysql2.
  mysql2 3.26 and later refuse to request the server's RSA public key over a connection without TLS, which `caching_sha2_password` needs to send the password; set `ssl`, `serverPublicKey` or `allowPublicKeyRetrieval: true` for such servers.

### Patch Changes

- b75f552: Fix the `cormo` command, which failed to start, and `cormo version`, which could not find the package version.

## 2.10.0

### Minor Changes

- 2f19b6a: Add size option to Object type for MySQL text variants (TINYTEXT, MEDIUMTEXT, LONGTEXT), e.g. `cormo.types.Object('medium')` or `'object(medium)'`

## 2.9.0

### Minor Changes

- 3ce671e: Support the latest MongoDB driver (v7). Requires MongoDB server 4.2+.

## 2.8.1

### Patch Changes

- cbf249e: Store null as SQL NULL for object and array columns instead of the string `'null'`, so `$not: null` queries correctly match rows with values

## 2.8.0

### Minor Changes

- 0e80bbb: Prefix auto-generated index names with the table name for PostgreSQL and SQLite to avoid schema-wide name collisions

## 2.7.0

### Minor Changes

- 7da01c6: Add size option to Text type for MySQL text variants (TINYTEXT, MEDIUMTEXT, LONGTEXT)

## 2.6.0

### Minor Changes

- dc5ee11: update dependencies

## 2.5.0

### Minor Changes

- 2a6281a: Add support for SQL comments in queries and operations

## 2.4.0

### Minor Changes

- 61fcc65: Add PostgreSQL schema support to models

## 2.3.0

### Minor Changes

- a929b36: Update dependencies

## 2.2.0

### Minor Changes

- ba63659: Adopt changesets
