# Job Application Tracker — React + TypeScript

A Kanban-style job application tracker built with React 19, TypeScript, and Vite. Track applications across stages: Wishlist → Applied → Interview → Offer → Rejected.

## Features

- Kanban board with 5 stages
- Add, edit, delete applications
- Move jobs between stages via dropdown
- Search by company or role
- Filter by stage
- Stats bar: total, per-stage counts, interview rate
- localStorage persistence — data survives page refresh
- Fully typed with TypeScript interfaces

## Tech Stack

- **React 19** — component-based UI
- **TypeScript** — static typing, interfaces, generics
- **Vite** — fast dev server and bundler
- **CSS** — custom dark theme, no CSS framework

## How to Run

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── types/index.ts           # TypeScript interfaces (Job, Column, JobStatus)
├── hooks/useLocalStorage.ts # Generic typed custom hook
├── components/
│   ├── KanbanBoard.tsx      # Board layout with all columns
│   ├── JobCard.tsx          # Individual job card
│   ├── JobForm.tsx          # Add/edit modal form
│   └── Stats.tsx            # Summary stats bar
└── App.tsx                  # Root state management
```

## TypeScript Concepts Used

- Interfaces (`Job`, `Column`)
- Union types (`JobStatus = 'Applied' | 'Interview' | ...`)
- Generics (`useLocalStorage<T>`)
- Props typing with `interface Props`
- Type assertions and narrowing
- `Omit<T, K>` utility type

## What I Learned

- React component composition and prop drilling
- Custom hooks for reusable stateful logic
- TypeScript generics for type-safe utilities
- Controlled form components in React
- State management with `useState` and `useLocalStorage`
