# tmpl-javascript-npm-express

KubeRocketCI template for a TypeScript web service built with Express 5 and npm.

It is a minimal HTTP service with one route, Vitest and Supertest tests, ESLint and Prettier.

## Stack

| Component       | Version                                       |
| --------------- | --------------------------------------------- |
| Node.js         | 26 (Dockerfile base `node:26.2.0-alpine3.23`) |
| Express         | 5                                             |
| TypeScript      | 6                                             |
| Package manager | npm                                           |
| Tests           | Vitest, Supertest, V8 coverage                |

## Scripts

```bash
npm ci            # install dependencies
npm run dev       # start with auto-reload on http://localhost:8080
npm run build     # compile TypeScript to dist/
npm start               # run the compiled service
npm run test      # run the tests
npm run test:coverage   # tests with coverage (text and lcov in coverage/)
npm run lint      # ESLint
npm run format:check    # Prettier
```

The port comes from `PORT` (default `8080`). `.env` is read if it exists, see `.env.example`.

## Docker

The Dockerfile copies `dist/` and `node_modules/`, so install and build first:

```bash
npm ci && npm run build
docker build -t tmpl-javascript-npm-express .
docker run --rm -p 8080:8080 tmpl-javascript-npm-express
```

## Layout

```
src/app.ts         the Express app (importable for tests)
src/index.ts       starts the server
src/app.test.ts    tests
vitest.config.ts   test and coverage settings
```

## License

Apache License 2.0, see [LICENSE](LICENSE).
