---
title: "Agenda: Specs, Tests and Reviewing Agent Code"
start_date: "2027-02-09"
type: "activity"
draft: 1
heading_max_level: 3
ordering: 0
agenda: 1
---

## Goals

- Turn a need into acceptance criteria and tests
- Write useful tests for a React and TypeScript codebase
- Catch problems in code that looks finished

## Agenda

1. Acceptance criteria (20 min)
1. UI testing: categories and practice (40 min)
1. Safeguards (10 min)
1. Review a flawed component (30 min)

Everyone does every step. Choose an agent or work by hand, step by step; you can mix.

## Acceptance Criteria

Your teammate asks for "a way to create a module." With a partner, write five or six criteria that say when it is done. Each one should be something you could check.

> Given I leave the title empty, when I submit, then I see an error and nothing is saved.

Cover success, bad input, a server error and someone who isn't allowed.

| With an agent | By hand |
| :-- | :-- |
| Write your list first. Then ask the agent what cases are missing, and decide which to accept. | Write your list first. Then trade with another pair and add what each other missed. |

## UI testing

Today is about writing **useful** tests for a real React + TypeScript codebase (the starter app UI), without turning testing into busywork.

## Categories of Tests
Different kinds of code require different approaches to testing. In front-end development with React, there are a few different genres:

<table class="test-genres">
  <tbody>
    <tr>
      <th>
        <div>1. Unit tests</div>
        <span class="badge success">Required</span> <br />for new/changed  logic
      </th>
      <td>
        <div><strong>For:</strong> pure functions (utilities, small helpers)</div>
        <div><strong>Checks for:</strong> given input X, output is Y (no DOM, no React, no network)</div>
        <div><strong>Examples:</strong></div>
        <ul>
          <li>ui/src/utils/dateUtils.ts</li>
          <li>ui/src/utils/userUtils.ts</li>
        </ul>
      </td>
    </tr>
    <tr>
      <th>
        <div>2. Component tests</div>
        <span class="badge success">Required</span> <br />for new/changed user-visible behavior
      </th>
      <td>
        <div><strong>For:</strong> React components/pages</div>
        <div><strong>Checks for:</strong> user-visible behavior (what renders, what text appears, what state is shown)</div>
        <div><strong>Examples:</strong></div>
        <ul>
          <li>ui/src/components/ui/DataListView.tsx</li>
          <li>ui/src/components/ui/LoadingSpinner.tsx</li>
        </ul>
      </td>
    </tr>
    <tr>
      <th>
        <div>3. Provider / hook tests</div>
        <span class="badge success">Required</span> <br />
        if auth/session/role/persistence logic changes
      </th>
      <td>
        <div><strong>For:</strong> Context providers and custom hooks</div>
        <div><strong>Checks for:</strong> state transitions + side effects (auth checking, persistence, redirects)</div>
        <div><strong>Examples:</strong></div>
        <ul>
          <li>ui/src/contexts/AuthContext.tsx</li>
          <li>ui/src/hooks/useViewMode.ts</li>
        </ul>
      </td>
    </tr>
    <tr>
      <th>
        <div>4. API-layer tests</div>
        <span class="badge">Optional</div>
        </th>
      <td>
        <div><strong>For:</strong> frontend API wrapper functions</div>
        <div><strong>Checks for:</strong> URL/header/body building + consistent error handling</div>
        <div><strong>Examples:</strong></div>
        <ul>
          <li>ui/src/utils/api.ts</li>
        </ul>
      </td>
    </tr>
    <tr>
      <th>
        <div>5. Integration-ish UI tests</div>
        <span class="badge">Optional</div>
        </th>
      <td>
        <div><strong>For:</strong> a critical flow spanning multiple components (sometimes routing)</div>
        <div><strong>Checks that:</strong> “this flow works end-to-end inside React,” without a real browser</div>
        <div><strong>Example:</strong> one <strong>login flow</strong> test (for later)</div>
      </td>
    </tr>
    <tr>
      <th>
        <div>6. E2E tests</div>
        <span class="badge">Optional</div>
      </th>
      <td>
        <div><strong>For:</strong> real browser + real app (Playwright/Cypress)</div>
        <div><strong>Checks for:</strong> the whole stack behaves correctly from a user’s perspective</div>
        <div><strong>Why not today:</strong> more setup, slower feedback (for later)</div>
      </td>
    </tr>
  </tbody>
</table>


## Setup

In the UI repo (`starter-app/ui`):

```bash
docker exec -it app_frontend npm test
```

Optional:

```bash
docker exec -it app_frontend npm run test:ui
docker exec -it app_frontend npm run test:coverage
```

## Practice

| Category | What you’ll practice | Link |
|---|---|---|
| Unit tests | Date formatting utilities | [DateUtils walkthrough](/activities/02-ui-testing-02-dateutils) |
| Component tests | Form interaction + mocking fetch | [LoginPage walkthrough](/activities/02-ui-testing-03-login) |
| Provider / hook tests | Context state + side effects | [AuthContext walkthrough](/activities/02-ui-testing-04-authcontext) |
| Cheatsheet | Mocks + patterns reference | [Testing cheatsheet](/activities/02-ui-testing-05-cheatsheet) |

After the walkthrough, turn one of your acceptance criteria into a test. A good target is a `validateModuleTitle` helper, which counts toward [HW4](/assignments/hw04).

| With an agent | By hand |
| :-- | :-- |
| Ask for tests from your criteria, before any implementation. Delete any test you can't explain. | Write the test from your criterion, using the walkthrough as a model. |

Either way, run it and **watch it fail** before you write the helper.

## Safeguards

Set these up before building anything on Thursday:

- **Tests:** they run, and a new one can fail
- **Lint and type check:** run the scripts listed in `ui/package.json`
- **Git:** work on a branch, and commit before each big change
- **Permissions, if using an agent:** read each request before approving it, and keep secrets and real user data out of reach

## Review a Flawed Component

This component compiles and often looks right. It should list a course's modules, with loading, error, empty and success states.

```tsx
function ModuleList({ courseId }: { courseId: string }) {
  const [modules, setModules] = useState<any[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`${API_URL}/courses/${courseId}/modules`)
      .then((res) => res.json())
      .then((data) => setModules(data))
      .catch(() => setError('Something went wrong'));
  }, []);

  if (modules.length === 0) return <p>No modules yet.</p>;
  if (error) return <p>{error}</p>;

  return (
    <ul>
      {modules.map((m, i) => (
        <li key={i}>
          <Link to={`/modules/${m.id}`}>{m.title}</Link>
        </li>
      ))}
    </ul>
  );
}
```

On your own for 10 minutes, find as many problems as you can. For each, say what a user would see. Then compare with a partner.

| With an agent | By hand |
| :-- | :-- |
| After your own pass, ask the agent to review it. What did it miss, and was anything it reported wrong? | After your own pass, check it against [HW4](/assignments/hw04): routes, types and the four states. |

<!-- .info -->
> **Discuss:** Which problems would a passing test have caught? Which needed someone to read the code?

## Before Thursday

- Choose one item from your HW4 checklist, and make sure it has a GitHub issue with acceptance criteria
- Pull the latest `main` and confirm the tests run
