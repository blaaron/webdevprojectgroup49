# CodeBear

CodeBear is a responsive coding-learning application built with React, TypeScript, HTML, CSS, and JavaScript. The repository includes a frontend powered by Vite and an optional lightweight mock backend for local development.

## Technical alignment

- Frontend: React with TypeScript, rendered in the browser with standard HTML, CSS, and JavaScript.
- Optional backend: a Node.js mock API is available through `npm run mock:api`.
- Responsive design: the UI is structured for mobile, tablet, and desktop layouts.
- Version control: the project is managed in Git with a standard application structure.

## Project structure

```text
src/        React application source
public/     Static assets
api/        Serverless endpoints and mock JSON data
scripts/    Local development scripts
supabase/   Database migrations and edge functions
```

## Getting started

### Prerequisites

- Node.js 18+
- npm

### Install dependencies

```sh
npm install
```

### Run the frontend

```sh
npm run dev
```

### Run the optional mock backend

```sh
npm run mock:api
```

The mock API starts on `http://localhost:3001` by default.

## Mock API endpoints

- `GET /health`
- `GET /api/mock`
- `GET /api/mock/leaderboard`
- `GET /api/mock/quests`
- `GET /api/mock/languages`

Set a custom port with `MOCK_API_PORT` if needed.

## Quality checks

```sh
npm run build
npm run test
```

## Git workflow

Use short-lived branches and keep commits focused by concern, for example:

```sh
git checkout -b feat/responsive-layout
git add .
git commit -m "Add responsive layout refinements and mock API"
```

## Notes

- Production data currently uses the existing Supabase integration.
- The mock API is intended for demos, local UI development, and component testing without external services.
