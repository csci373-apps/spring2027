---
title: "Agenda: Inside the Backend"
start_date: "2027-01-19"
type: "activity"
draft: 1
heading_max_level: 3
ordering: 0
agenda: 1
---

## Goals

- Understand the difference between models, schemas and routes
- Read and understand existing backend code
- Understand how requests flow through the backend
- Explain dependency injection and authentication
- Be comfortable asking questions about confusing code

## Agenda (100 minutes)

1. Models vs. schemas vs. routes (20 min)
1. Decorators, dependency injection and JWT (15 min)
1. Code scavenger hunt (20 min)
1. Add a protected route (35 min): use `Depends(get_current_active_user)`, then call it with and without a token
1. Recap and next steps (10 min)

## Models vs Schemas vs Routes (20 minutes)

Think of the backend as a restaurant:

- A **route** is the waiter. It takes your request to the kitchen and brings back a response.
- A **schema** is the order form. It says what you are allowed to ask for, and what will come back to you.
- A **model** is how the pantry is organized. It says what gets stored, and where.

As you read, pause at each set of questions. Answer them with a partner before moving on.

## The Three Layers
When the web or mobile app asks for something, the request passes through three layers before it reaches the database. Each layer has one job, so that you can change one without rewriting the others.

{% no-copy %}
```bash
Routes   (API endpoints)   ← what clients call
   │
Schemas  (Pydantic)        ← what data is allowed in and out
   │
Models   (SQLAlchemy)      ← how data is stored
   │
Database (PostgreSQL)
```

<!-- .info -->
<!-- .full-width -->
> **Pause and discuss**
> 1. Where would you put a rule like "passwords need 8 characters"? Why there?
> 2. If the database changed, which layer would you hope not to touch?

## Models: Database Tables
Applications need to retain data even after they restart. This persistent data is stored in a database.

SQLAlchemy models allow us to represent and interact with database tables using Python classes:

- Each model class represents a table.
- Each column attribute represents a column.
- Each instance represents a row.

Here is part of `backend/models/user.py`:

{% no-copy %}
```python
class User(Base):
    __tablename__ = "users"

    username = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    role_id = Column(Integer, ForeignKey("roles.id"))
    # ...other columns

    role = relationship("Role", backref="users")
```

The `role_id` column establishes a foreign key between the `users` and `roles` tables. The `relationship()` allows us to navigate between related Python objects (e.g., `user.role`) without manually writing SQL joins.

<!-- .info -->
<!-- .full-width -->
> **Pause and discuss**
> 1. Why store `hashed_password` instead of `password`?
> 2. What does `role` give you that `role_id` alone doesn't?

**Takeaway:** Models define how data is structured, stored, and accessed in the database. Input validation and output formatting are separate responsibilities.

## Schemas: API Contracts
You can't trust what arrives from the outside, and you shouldn't send back everything you store. A schema is a promise about the shape of the data going in and coming out. Pydantic checks that promise for you, and rejects a badly formed request with a `422` error.

`422` is an **HTTP status code**. See [HTTP status codes](/activities/day-02-teams-request-trace#http-how-the-app-and-server-communicate) for what the common ones mean.

Here is part of `backend/schemas/auth.py`:

{% no-copy %}
```python
class UserBase(BaseModel):
    username: str
    email: EmailStr
    # ...optional profile fields

class UserCreate(UserBase):      # coming IN at registration
    password: str

class UserResponse(UserBase):    # going OUT to the client
    id: int
    is_active: bool
    # ...other fields
```

<!-- .info -->
<!-- .full-width -->
> **Pause and discuss**
> 1. Why does `UserCreate` have a password when `UserResponse` doesn't?
> 2. What should happen if someone sends an email without an `@`?

**Takeaway:** Schemas define the API contract. They validate input and format output.

## Routes: API Endpoints
A route connects a web address to a Python function. It is where decisions get made: is this person who they say they are, and what should they get back?

Here is the login route in `backend/routes/auth.py`:

{% no-copy %}
```python
@router.post("/login", response_model=Token)
async def login(
    login_data: UserLogin,
    db: AsyncSession = Depends(get_db),
):
    user = await authenticate_user(login_data.username, login_data.password, db)
    if not user:
        raise HTTPException(status_code=401, detail="Incorrect username or password")
    # ...more checks: is the account active and the email verified? (403 if not)
    # ...then create the token and return it
```

This is shortened; open the file to see the whole route. `authenticate_user`, in `backend/core/auth.py`, does the checking:

{% no-copy %}
```python
async def authenticate_user(identifier: str, password: str, db: AsyncSession):
    user = await get_user_by_login_identifier(identifier, db)  # username or email
    if not user or not verify_password(password, user.hashed_password):
        return None
    return user
```

Read it as four steps:

1. **Receive** a username and password, shaped like `UserLogin`. FastAPI also hands the function a database session (`Depends(get_db)`).
2. **Look up** the user.
3. **Check** the password, and stop with a `401` error if anything is wrong.
4. **Reply** with a token that proves who you are on later requests.

<!-- .info -->
<!-- .full-width -->
> **Pause and discuss**
> 1. Why does a wrong username get the same error as a wrong password?
> 2. What would break if the password check were removed?

**Takeaway:** Routes contain the business logic that is accessible to external clients (like our web app and our mobile app). Think of it as the way that clients can interact with the data in the system.

## Decorators: What's That `@` Line?

The `@router.post("/login")` syntax applies a **decorator** to the function defined immediately below it. In this case, the decorator registers the function with FastAPI as the handler for HTTP POST requests to the /login endpoint. When a matching request arrives, FastAPI calls the registered function. Think of it like a sign on a waiter's station that says *"login orders come here"*.

Consider the following code, and predict exactly what it prints:

{% no-copy %}
```python
def log_calls(func):
    def wrapper():
        print(f"Calling {func.__name__}")
        return func()
    return wrapper

@log_calls
def greet():
    print("Hello!")

greet()
```

Now try running this code in a python file.

<!-- .info -->
<!-- .full-width -->
> **Pause and discuss**
> 1. `@log_calls` is shorthand for `greet = log_calls(greet)`. So which function runs when you call `greet()`?
> 2. If you deleted `@router.post("/login")`, the `login` function would still exist. Why couldn't anyone reach it?

## Dependency Injection: Who Gave Us `db`?

The login route uses a database session, `db`, but never creates one. It asks for it with `Depends(get_db)`, and FastAPI supplies it. This is **dependency injection**: a function states what it needs, and something else provides it. Waiters are handed a notepad at the start of a shift; they don't make their own.

Here is `get_db`, from `backend/database/__init__.py`:

{% no-copy %}
```python
async def get_db():
    async with AsyncSessionLocal() as session:
        yield session  # the route runs while the session is open
```

The `yield` hands over the session, waits for the route to finish, and then the session is closed.

<!-- .info -->
<!-- .full-width -->
> **Pause and discuss**
> 1. On paper, rewrite the login route without `Depends`, opening and closing the session yourself. What would it be like to do that in 20 routes?
> 2. How could a test give this route a practice database without changing the route's code?

## JWT: How Does the Server Know Who You Are?

HTTP is stateless: each request is independent of previous requests. Once you log in successfully, the server issues a **JSON Web Token (JWT)**. The client includes this token in subsequent requests that require authentication.

The token contains information identifying the user, an expiration time, and a cryptographic signature that allows the server to verify its authenticity. This allows users to make authenticated requests without submitting their credentials each time.

A JWT usually travels in the `Authorization` [header](/activities/day-02-teams-request-trace#http-how-the-app-and-server-communicate) as a **bearer token**: `Authorization: Bearer <access_token>`. "Bearer" means that whoever holds (bears) the token can use it, so it must be kept secret and sent only over HTTPS.

**Try it:** Run the app locally, log in with a test account at `http://localhost:8000/docs`, and copy the `access_token`. Paste it into <a href="https://jwt.io" target="_blank" rel="noopener noreferrer">jwt.io</a> to inspect its contents. Only use a disposable local test token, never a production token.

<!-- .info -->
<!-- .full-width -->
> **Pause and discuss**
> 1. The contents of a signed JWT are readable, not encrypted. What information should never be included?
> 2. If you modify the token to change your `role` to `admin`, how does the server detect that it has been altered?

### Requiring authentication

A route can require authentication using FastAPI's dependency injection system:

{% no-copy %}
```python
@router.get("/me", response_model=UserResponse)
async def get_current_user_info(
    current_user: User = Depends(get_current_active_user),
):
    return serialize_user(current_user)
```

Before executing the route handler, FastAPI calls `get_current_active_user`. This function extracts the token from the request, verifies its signature and expiration time, and retrieves the corresponding user from the database.

If authentication fails, FastAPI returns an error without executing the route handler.

## The Flow
Alice logs in. Before checking the answer, put these steps in order with your partner:

- The password is checked and a token is created
- The `User` table is queried
- `POST /api/auth/login` arrives with a username and password
- The token is formatted as a `Token` response and sent back as JSON
- The `UserLogin` schema checks the request
- The login function starts running

{% collapsible closed %}
#### Check your answer

1. **Request arrives:** `POST /api/auth/login` with a username and password
2. **Schema validates:** Pydantic checks the request against `UserLogin`
3. **Route executes:** the login function runs
4. **Model queries:** SQLAlchemy queries the `User` table
5. **Business logic:** the password is checked and a token is created
6. **Response:** the `Token` schema formats it, and JSON goes back to the client

**Takeaway:** Each layer does one job. This separation makes code maintainable.

#### And then?

Alice now asks for her own profile with `GET /api/auth/me`. With your partner, list what happens. What does she have to send, and which function checks it?


## Activity: Code Scavenger Hunt (20 minutes)
> **Instructions:**
> 1. Work with your team
> 2. Explore the codebase - look at different files
> 3. Answer the questions below - be specific
> 4. Ask questions - if something is confusing, ask!

### Task 1: Find a Model
- Find the User model
- What table does it map to?
- What columns does it have?
- What relationships does it have?

### Task 2: Find a Schema
- Find a schema that validates input
- What fields does it validate?
- Find a schema that formats output
- What fields does it include/exclude?

### Task 3: Find a Route
- Find a GET endpoint
- What does it return?
- Find a POST endpoint
- What does it accept?
- Find a route that uses a relationship
- How does it query related data?

### Task 4: Trace a Request
- Pick an endpoint (not login)
- Trace it: Route → Schema → Model → Database
- What happens at each step?

(You will share out your findings)


## Next Steps

### Before Thursday

Read the backend resources:

- [Intro to FastAPI](../resources/backend-01-fastapi-intro)
- [Testing API Endpoints](../resources/backend-05-testing)

### Thursday

Pytest workshop - learn to write tests

### Homework

HW0 due this Wednesday at 11:59PM
