---
title: "Agenda: React I: Components, State and Props"
start_date: "2027-01-28"
type: "activity"
draft: 1
heading_max_level: 3
ordering: 0
agenda: 1
---

## Goals

- Break a screen into components that pass data with props
- Keep state, and handle loading, error, empty and success
- Write it yourself: no AI-generated code yet

## Agenda (100 minutes)

1. Mini-lecture: components, state and props (30 min)
1. Individual task (60 min)
1. Turn-in (10 min)

## Introduction

React feels like “a lot” at first. Today you’ll build one small page from scratch, connect it to the backend, and learn just enough architecture to keep going.

**Assigned reading (use these while you work):**
- [Intro to React](/resources/web-ui-01-intro-to-react)
- [TypeScript & JavaScript Patterns](/resources/web-ui-02-typescript-js-patterns)
- [Front-End Design with Mantine UI & Tailwind](/resources/web-ui-03-mantine-tailwind)

## Goal

By the end of this lesson, you should be able to:

- Fetch real data from the backend in React.
- Explain and implement UI states: loading / error / empty / success.
- Break a screen into components and pass data with props.


## Task (individual)

## Branch

- Create a branch: `scratch/<yourname>-react-practice`.

## Build one minimal list page

Pick one (Modules if available; otherwise Groups or Courses).

## Recreate an existing endpoint (recommended: Groups)

Use the backend endpoint:

- `GET /api/groups` (authenticated)

That means your fetch URL should look like:

- `${API_URL}/groups`

## Starter code (copy/paste)

Create a new page component (your team will agree on the exact file + route), and start from this:

```tsx
import { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';

export default function PracticeGroupsPage() {
  const { API_URL } = useAuth();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchItems() {
      try {
        setLoading(true);
        setError(null);
        const token = localStorage.getItem('auth_token');
        const res = await fetch(`${API_URL}/groups`, {
          headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        });
        if (!res.ok) throw new Error('Failed to fetch groups');
        setItems(await res.json());
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    }
    fetchItems();
  }, [API_URL]);

  // UI states
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (items.length === 0) return <div>No groups found.</div>;

  return (
    <div>
      <h1>Groups</h1>
      <pre>{JSON.stringify(items, null, 2)}</pre>
    </div>
  );
}
```

> #### Summary of the Code Above
> 
> - Adds state: `items`, `loading`, `error`.
> - Fetches once on mount (`useEffect`).
> - Renders UI states:
>   - loading
>   - error
>   - empty
>   - success (render list)
> - Uses `useAuth()` to get `API_URL` for your request.

## How to test your page (run + route)

- Access the front end web server from Docker (probably runs on port 5432)
- Log in at `/login`.
- Add a route to your page in `ui/src/App.tsx`:
  - Import your page component near the other imports.
  - Add a new `<Route ... />` near the other “User routes”.
  - Tip: copy the `/dashboard/user/groups` route and change the `path` + page component.
- Visit your route in the browser and confirm you see:
  - Loading, then either JSON data or an empty state.
  - If you get a 401/403, log in again and refresh.

## Pick 1-2 enhancements to complete:

1. Replace the `<pre>` with a real list (`<ul><li>...</li></ul>`).
1. Add a simple search filter (`filter(...)`) and conditional rendering.
1. Extract `ItemsList` as a child component that receives `items` as props.
1. Swap one HTML element for Mantine (`Button`, `Alert`, or `Loader`).
1. Add one CRUD action (pick one):

    - Create: add a small form and call `POST /api/groups`
    - Edit: add an “Edit” button per item and call `PATCH /api/groups/{id}`
    - Delete: add a “Delete” button per item and call `DELETE /api/groups/{id}`
    - Note: these endpoints may require an admin/manager role (if you get 403, that’s expected).



## Turn-in (end of class)
- Open a PR (do not merge).
- In the PR description:
  - Endpoint called (method + path)
  - UI states handled
  - Enhancement(s) that you made
