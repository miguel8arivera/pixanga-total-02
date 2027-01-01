# Pixanga Total

Web app for browsing football fields. Fields and clients come from the [pixanga-total-backend](https://github.com/miguel8arivera/pixanga-total-backend) API.

## Features

- Responsive grid of fields (1, 2, or 3 columns depending on screen width).
- Each card shows the name, type and address of a field, with a reference photo and recommendations for its type.
- Loading, error (with retry) and empty states for everything read from the API.
- UI built with Material UI.

## Tech Stack

- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Material UI](https://mui.com/) (`@mui/material`, `@mui/icons-material`) with Emotion

## Requirements

- [Node.js](https://nodejs.org/) and npm

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production (type-check + build)
npm run build

# Preview the production build
npm run preview
```

## API

| Environment | API used |
| --- | --- |
| `npm run dev` | `http://localhost:3000`: run `npm run dev` in `pixanga-total-backend` |
| Production build | The deployed API |

Set `VITE_API_URL` to use another one. The deployed API only accepts requests from the published site, so it does not work from `localhost`.

## Administration

Open the site with `#/admin` at the end of the address. The administrator signs in with Cognito, approves or rejects fields, and confirms or cancels bookings. The screen is not linked from the site, and the API checks every request.

A forgotten password is replaced with a code sent by email. The session is kept between visits and ends 24 hours after signing in, at most.

In development there is no Cognito: start the backend with `ADMIN_TOKEN=<any value> npm run dev` and enter that value.

## Project Structure

```
src/
├── App.tsx         # Page layout; loads the fields shared by several sections
├── api.ts          # API client and response validation
├── useResource.ts  # Loading, error and retry state
├── data.ts         # Field types: title, players, photo and recommendations
├── types.ts        # Shared types
├── admin/          # Administration screen, loaded on demand
├── route.ts        # Chooses between the site and the administration screen
├── schemas/        # Form validation
└── components/     # Page sections
```

## Adding a Field

Fields are not stored in this repository. An owner registers one through the API and it is published once the administrator approves it.
