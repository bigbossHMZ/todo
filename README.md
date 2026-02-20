# Todo Frontend (React + JavaScript)

A frontend application built to demonstrate practical React and JavaScript engineering skills while integrating with a separate Todo backend API.

## What This Project Demonstrates

- Building a modular React app with clear feature and UI component separation.
- Managing async CRUD flows against a backend API.
- Writing reusable UI primitives (`Button`, `BaseInput`, `Checkbox`, `TextArea`).
- Using a custom hook (`useTodoListManager`) to centralize state and side effects.
- Handling data-shape translation between frontend and backend (`camelCase` <-> `snake_case`).
- Basic test setup with Jest and Testing Library.

## Features

- Create and delete Todo Lists.
- Create, update, check/uncheck, and delete Todos.
- Optional date/deadline support for Todos.
- Light/Dark mode toggle.
- Modular CSS styling with component-level styles.

## Tech Stack

- React 18
- JavaScript (ES6 modules)
- Webpack + Babel
- Jest + Testing Library
- CSS Modules

## Project Structure

```text
src/
  components/
    features/      # Todo-focused feature components
    ui/            # Reusable UI primitives
  hooks/           # Custom state/logic hooks
  services/        # API service layer
  types/           # JSDoc type definitions
```

## Backend Integration

The app consumes a Todo backend API currently configured in:

- `src/services/service.js`

Current base URL:

```js
const BASE_URL = "http://127.0.0.1:8000";
```

Endpoints used include:

- `GET /todo-lists/`
- `POST /todo-lists/`
- `DELETE /todo-lists/:id`
- `POST /todos/`
- `PUT /todos/:id`
- `DELETE /todos/:id`

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start development server

```bash
npm start
```

### 3. Run tests

```bash
npm test
```

### 4. Build

```bash
npm run build
```

## Why This Repo Matters

This project is designed as a portfolio-ready example of how I:

- Translate product behavior into clean React architecture.
- Build reusable components instead of one-off UI code.
- Integrate confidently with backend APIs and manage asynchronous state updates.
- Write maintainable code with progressive refactoring in mind.

## Roadmap

- Drag-and-drop between todo lists.
- Better filtering/sorting (checked/unchecked, date priority).
- Error handling and user-facing notifications.
- More unit and integration tests.

