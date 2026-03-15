# FreelanceHub

A freelancing advertisement website built with React, Vite, and React Router DOM.

## Tech Stack

- **React** 19
- **Vite** 8
- **React Router DOM** 7

## Project Structure

```
src/
├── header/
│   ├── Header.jsx      # Sticky navbar with navigation links
│   └── Header.css
├── App.jsx             # Route definitions and page components
├── App.css             # Global styles
├── main.jsx            # App entry point with BrowserRouter
└── index.css
```

## Pages

| Route | Page |
|-------|------|
| `/` | Home |
| `/services` | Services |
| `/portfolio` | Portfolio |
| `/about` | About |
| `/contact` | Contact |

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install & Run

```bash
npm install
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview
```

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
