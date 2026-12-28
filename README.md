# Pixanga Total

Web app for browsing football fields. It shows a catalog of fields as cards with an image, description, rating, and useful recommendations.

## Features

- Responsive grid of fields (1, 2, or 3 columns depending on screen width).
- Each card includes an image, title, star rating (half stars supported), description, and recommendations as chips.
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

## Project Structure

```
pixanga-total-02/
├── index.html          # HTML entry point
├── vite.config.ts      # Vite configuration
├── tsconfig.json       # TypeScript configuration
└── src/
    ├── main.tsx        # Mounts the app in the DOM
    ├── App.tsx         # Main layout and field grid
    ├── FieldCard.tsx   # Card for a single field
    ├── data.ts         # Field data
    └── types.ts        # Types (FootballField)
```

## Adding a Field

Add an object to the `fields` array in `src/data.ts`:

```ts
{
  id: '4',
  title: 'Field name',
  description: 'Short description.',
  recommendations: ['Tip 1', 'Tip 2'],
  image: 'https://...',
  rating: 4.5,
}
```

The `FootballField` model is defined in `src/types.ts`:

| Field             | Type       | Description                          |
| ----------------- | ---------- | ------------------------------------ |
| `id`              | `string`   | Unique identifier                    |
| `title`           | `string`   | Field name                           |
| `description`     | `string`   | Description                          |
| `recommendations` | `string[]` | Recommendations shown as chips       |
| `image`           | `string`   | Image URL                            |
| `rating`          | `number`   | Rating (0–5, in steps of 0.5)        |
