![test](https://github.com/croquiscom/cormo/workflows/test/badge.svg)
[![Coverage Status](https://coveralls.io/repos/github/croquiscom/cormo/badge.svg?branch=main)](https://coveralls.io/github/croquiscom/cormo?branch=main)

CORMO is an ORM framework for Node.js.

You can see the documentation on http://croquiscom.github.io/cormo/.

# Projects

- [Core](packages/cormo)
- [GraphQL extension](packages/graphql)
- [Documentation](doc)

# Development

This is a [pnpm workspace](https://pnpm.io/workspaces).

```
$ pnpm install
$ docker compose up -d
$ pnpm test
```

To release, run `pnpm changeset` at the repository root and pick the packages to bump.
When the changeset is merged into `main`, the release workflow opens a release pull request,
and merging that publishes the packages to npm and tags each as `<name>@<version>`.
