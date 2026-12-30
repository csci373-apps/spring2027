---
title: "Agenda: From Web to Mobile with an Agent"
start_date: "2027-02-16"
type: "activity"
draft: 1
heading_max_level: 3
ordering: 0
agenda: 1
---

## Goals

- Understand how React Native and React are similar and different
- Understand what Expo is, set up a project and read its structure
- Build a mobile feature from a spec
- Disclose AI use and show how you validated it
- Reflect on what you learned from HW4

## Agenda (100 minutes)

1. React Native, Expo and code walkthrough (30 min)
1. Instructor demo: progress visualization (15 min)
1. Student build: profile details card (45 min)
1. Discussion and pull request (10 min)

## React Native vs React

#### What is React Native?

React Native enables the development of mobile applications using React. Applications are written in JavaScript or TypeScript and execute on both iOS and Android platforms. React Native utilizes native components rather than web components, maintaining conceptual similarity to React while incorporating mobile-specific differences.

**Key Point:** React Native applies React concepts to mobile development, using the same fundamental principles but with different component implementations.

#### Similarities

The following similarities exist between React (web) and React Native (mobile):

1. **Component-based architecture:**
   - Identical component model
   - Props and state function identically
   - Equivalent lifecycle concepts

2. **Hooks:**
   - useState and useEffect function identically
   - Custom hooks function identically
   - Context API functions identically

3. **TypeScript:**
   - Identical type system
   - Equivalent interfaces and types
   - Equivalent benefits

4. **State management:**
   - Local state (useState)
   - Global state (Context)
   - Equivalent patterns

**Example:**

```typescript
// React (Web)
function Button({ title, onPress }) {
  return <button onClick={onPress}>{title}</button>;
}

// React Native (Mobile)
function Button({ title, onPress }) {
  return <Pressable onPress={onPress}><Text>{title}</Text></Pressable>;
}

// Identical component logic, different component implementations
```

**Key Point:** The React concepts previously covered apply to mobile development as well.

#### Differences

The following differences exist:

1. **Components:**
   - Web: `<div>`, `<button>`, `<input>`
   - Mobile: `<View>`, `<Pressable>`, `<TextInput>`
   - No HTML elements in React Native
   - Learn more: <a href="https://reactnative.dev/docs/components-and-apis" target="_blank" rel="noopener noreferrer">React Native Core Components</a>

2. **Styling:**
   - Web: CSS or CSS-in-JS
   - Mobile: StyleSheet API (similar to CSS but different)
   - Flexbox is the primary layout system

3. **Navigation:**
   - Web: URL-based routing (React Router)
   - Mobile: Stack/Tab navigation (React Navigation or Expo Router)
   - Different navigation patterns

4. **Platform differences:**
   - iOS and Android exhibit different behaviors
   - Platform-specific code may be required
   - Testing must be performed on both platforms

**Example:**

```typescript
// Web: CSS
<div style={{ padding: 20, backgroundColor: 'blue' }}>

// Mobile: StyleSheet
<View style={styles.container}>
  // styles.container = { padding: 20, backgroundColor: 'blue' }
</View>

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: 'blue',
  },
});
```

**Key Point:** Mobile uses different components and styling, but the React patterns are the same.


## Expo Setup & Structure

#### What is Expo?

Expo is a framework for React Native that simplifies development and deployment. It provides tools and services, including file-based routing (Expo Router) and built-in components and APIs.

**Advantages of Expo:**
- Simplified setup (no native code required initially)
- Rapid development (hot reload, simplified testing)
- Built-in features (camera, location, etc.)
- Streamlined deployment

**Key Point:** Expo simplifies React Native development.

#### Set Up Expo Project

Collaborate with your team to set up Expo by following these steps:

1. **Check prerequisites:**
   ```bash
   node --version  # Should be 18.x or 20.x
   npm --version
   ```

2. **Install Expo CLI (if needed):**
   ```bash
   npm install -g expo-cli
   # Or use npx (no install needed)
   ```

3. **Create new project (or use existing):**
   ```bash
   npx create-expo-app@latest MyApp --template
   # Or navigate to existing mobile/ directory
   cd mobile
   ```

4. **Start development server:**
   ```bash
   npm start
   # Or
   npx expo start
   ```

5. **Run on device/simulator:**
   - Scan QR code with Expo Go app (physical device)
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Press `w` for web

**Key Point:** Expo facilitates testing on physical devices and simulators.

#### Understand Project Structure

The typical structure of an Expo Router project consists of the following:

```bash
mobile/
├── app/                    # Expo Router app directory
│   ├── (auth)/            # Route group (auth screens)
│   │   └── login.tsx      # Login screen
│   ├── (tabs)/            # Route group (tab navigation)
│   │   ├── _layout.tsx    # Tab layout
│   │   ├── groups.tsx      # Groups tab
│   │   └── courses.tsx    # Courses tab
│   └── _layout.tsx         # Root layout
├── components/            # Reusable components
├── contexts/              # React Contexts
├── services/              # API services
├── types/                 # TypeScript types
├── utils/                 # Utility functions
├── package.json
└── app.json               # Expo configuration
```

**Key concepts:**
- **File-based routing:** Files in `app/` become routes
- **Route groups:** `(auth)` and `(tabs)` are groups (not routes)
- **Layouts:** `_layout.tsx` files define navigation structure
- **Components:** Reusable UI pieces
- **Services:** API calls and business logic

**Example:**

```typescript
// app/(tabs)/groups.tsx
// This becomes the /groups route in tab navigation

export default function GroupsScreen() {
  return (
    <View>
      <Text>Groups</Text>
    </View>
  );
}
```

Examine the existing codebase structure to observe these concepts in practice.

**Key Point:** Expo Router employs file-based routing, where files automatically become routes.


## Code Walkthrough

The mobile app follows a standard Expo Router structure:

- **`app/`** - Expo Router file-based routing. Files here become routes automatically:
  - `(auth)/` - Authentication screens (login, home)
  - `(tabs)/` - Tab navigation screens (courses, groups, profile, etc.)
  - `[id].tsx` files - Dynamic routes (e.g., `/courses/123`)

- **`components/`** - Reusable UI components (ErrorBoundary, ProtectedRoute, InfoBadge)

- **`contexts/`** - React Context providers (AuthContext for user authentication)

- **`services/`** - API service functions organized by resource (courses, groups, posts, etc.)

- **`types/`** - TypeScript type definitions for API responses and app data

- **`utils/`** - Utility functions (type guards, storage helpers)

- **`theme.ts`** - React Native Paper theme configuration with design tokens

- **`App.tsx`** - Root component (minimal in Expo Router, routing handled by `app/_layout.tsx`)


## Intro to Homework 5
* [Homework 5](/assignments/hw05)

With your team, divide up the work and decide how you will approach it.

## Today

- You’ll watch a quick Cursor demo (prompt → review → refine).
- Then you’ll use Cursor to add a small UI feature to the mobile app.
- <span class="badge">new</span> Check out the new [Working with the Cursor AI Editor](/resources/howto-06-cursor) guide in the Resources section.


## Setup

Work in `starter-app/mobile`.

- Run the app (Expo dev server)
- Open these files in Cursor:
  - `mobile/app/(tabs)/home.tsx`
  - `mobile/app/(tabs)/profile.tsx`

## Instructor demo: Progress visualization (15 minutes)

Watch how the prompt gets refined and why.

**Prompt 1 (start simple):**

```text
Create a component that shows progress across 9 modules
```

**Prompt 2 (add file path + stack):**

```text
In starter-app/mobile, create a component at mobile/components/demo/ModuleProgressCard.tsx that:
- Uses React Native Paper components (Card, Text, ProgressBar)
- Shows progress across 9 modules
```

**Prompt 3 (add details + integration):**

```text
Enhance the ModuleProgressCard component:
- Show "X of 9 modules completed" as text
- Add a progress bar showing overall completion percentage
- Use placeholder data (hard-code an array of 9 modules with some marked as completed)
- Use design tokens from theme.ts for spacing

Then import and render it in mobile/app/(tabs)/home.tsx under the existing content.
Definition of done: I can see a "Module Progress" card on the home screen showing completion status across 9 modules.
```

## Student build: Profile details card (45 minutes)

Add a new “details” card to the existing Profile screen.

**You will change:**
- `mobile/app/(tabs)/profile.tsx`
- plus **one new component file** you create

### Requirements (keep it simple)

- Use React Native Paper (`Card`, `Text`, etc.)
- Use `useAuth()` from `mobile/contexts/AuthContext.tsx` to get `user`
- Show a few fields (if present):
  - Username
  - Email
  - First/Last name
  - Organization
  - Bio
- If `user` is null, handle it gracefully (return `null` or show a simple message)

### Prompt A (create the component)

```text
In starter-app/mobile, create mobile/components/profile/UserProfileDetailsCard.tsx.

It should:
- Use React Native Paper (Card, Text)
- Use useAuth() from mobile/contexts/AuthContext.tsx
- Display 3–5 user fields (username, email, first/last name, organization if present)
- Use design tokens from theme.ts for spacing
- No any types

Definition of done:
- The component renders without TypeScript errors
```

### Prompt B (add it to the screen)

```text
In mobile/app/(tabs)/profile.tsx, import and render UserProfileDetailsCard.
Place it below the big profile header card.
Use proper spacing with designTokens.

Definition of done:
- I can see the new details card on the Profile tab
```

## Discussion
Answer briefly (2–3 sentences each):

1. How'd it go?
1. What prompt worked best today?
1. What did Cursor get wrong that you had to fix?
