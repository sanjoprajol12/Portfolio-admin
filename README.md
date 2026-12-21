# Portfolio admin portal

Vue 3 + Vuetify admin for the portfolio, hosted at https://portal.prajwalsainju.com.np. This repository is only the frontend. The API and database code live in the portfolio repository.

## Run locally

Start the portfolio server first (`npm start` in its repository, port 3000), then here:

```bash
cp .env.example .env
npm install
npm run dev
```

Open http://localhost:4010. The dev server forwards `/api` to port 3000.

## Deploy

Netlify builds this repository with `netlify.toml` and publishes `dist/`. It needs no environment variables. `/api/*` is forwarded to https://prajwalsainju.com.np, so the sign-in cookies belong to the portal's own domain.
# Portfolio-admin
