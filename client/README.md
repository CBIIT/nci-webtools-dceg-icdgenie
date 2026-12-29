# ICD Genie client

React app built with [Vite](https://vite.dev/). Use Node 24.

## Scripts

Run these in the `client` folder.

### `npm start`

Starts the Vite dev server on [http://localhost:3000](http://localhost:3000). Requests to `/api` are
proxied to the server on `http://localhost:9000`, so start the server first.

### `npm run build`

Builds the app for production into the `build` folder. This is what `docker/frontend.dockerfile` runs.

### `npm run preview`

Serves the production build on [http://localhost:4173](http://localhost:4173). `/api` is proxied to
`http://localhost:9000`, the same as the dev server.

### `npm test`

Runs the tests once with [Vitest](https://vitest.dev/).

### `npm run lint`

Runs ESLint with the config in `eslint.config.mjs`.
