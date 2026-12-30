---
title: "Agenda: Teams and Following a Request"
start_date: "2027-01-14"
type: "activity"
draft: 1
heading_max_level: 3
ordering: 0
agenda: 1
---

## Goals

- Draft a working agreement, including AI use
- Follow a login request from UI to database and back

## Agenda (100 minutes)

1. Meet your team (20 min)
1. Working agreement draft (30 min)
1. HTTP basics (10 min)
1. Trace a login request and draw it (30 min)
1. Teams compare drawings (10 min)

## HTTP: How the App and Server Communicate

When an application and its backend run on different computers (or even in different processes on the same computer), they need an agreed-upon way to exchange information. A **communication protocol** defines the rules for this exchange, including how messages are structured and how they should be interpreted.

There are many communication protocols, but **HTTP** (Hypertext Transfer Protocol) is the standard for communication between web applications and servers. It is widely supported by browsers, mobile applications, programming languages, and web frameworks.

HTTP follows a **request-response** model: a client initiates communication by sending a request, and the server processes that request and returns a response.

## Anatomy of an HTTP message

An HTTP request includes:

- **Method:** the type of operation being requested (e.g., `GET`, `POST`, `DELETE`).
- **Path:** the resource or endpoint being accessed.
- **Headers:** information about the request.
- **Body:** optional data sent to the server.

An HTTP response includes:

- **Status code:** the outcome of the request.
- **Headers:** information about the response.
- **Body:** optional data returned by the server.

Here is a simplified example of a login request:

{% no-copy %}
```text
+--------------------------------------------------+
| POST /api/auth/login HTTP/1.1                    |  start line
| Content-Type: application/json                   |  header
|                                                  |  blank line
| {"username": "alice", "password": "..."}         |  body
+--------------------------------------------------+
```

And the corresponding response:

{% no-copy %}
```text
+--------------------------------------------------+
| HTTP/1.1 200 OK                                  |  start line
| Content-Type: application/json                   |  header
|                                                  |  blank line
| {"access_token": "...", "token_type": "bearer"}  |  body
+--------------------------------------------------+
```

## Headers and body

The **body** contains the data being exchanged. The **headers** provide metadata about the message, such as its data format, authentication credentials, or caching instructions.

For example, `Content-Type: application/json` indicates that the body contains data formatted as JSON.

## Stateless communication

HTTP is a **stateless** protocol. Each request is independent, meaning that HTTP itself provides no mechanism for remembering previous interactions.

If an application needs to maintain information across requests -- such as whether a user is logged in -- it must implement additional mechanisms, such as session cookies or authentication tokens.

## Status codes

HTTP status codes provide a standardized way for servers to communicate the outcome of a request.

- **2xx:** Successful request
- **3xx:** Redirection
- **4xx:** Client-side error
- **5xx:** Server-side error

The following are common status codes used in this application:

| Code | Name | Meaning |
| --- | --- | --- |
| `200` | OK | The request succeeded. |
| `201` | Created | A new resource was created. |
| `400` | Bad Request | The request is invalid. |
| `401` | Unauthorized | Valid authentication credentials are missing. |
| `403` | Forbidden | The client does not have permission to perform the operation. |
| `404` | Not Found | The requested resource could not be found. |
| `422` | Unprocessable Content | The submitted data fails validation. |
| `500` | Internal Server Error | An unexpected error occurred on the server. |

<!-- .info -->
<!-- .full-width -->
> **Pause and discuss**
> 1. Why is it useful for clients and servers to follow a standardized communication protocol?
> 2. Which part of the login request contains the password? Why shouldn't it be included in the URL?
> 3. What is the difference between a `401` and a `403` response?

**Takeaway:** HTTP provides a standardized interface through which independently developed applications and servers can exchange information, regardless of their underlying programming languages or implementations.

## Activity: Trace a Login Request (30 minutes)

<!-- .info -->
> **Instructions:**
> 1. Work with your team
> 2. Follow one login from the screen to the database and back
> 3. Draw it as you go, and label each arrow with what is being sent
> 4. Ask questions - if something is confusing, ask!

### Task 1: Start at the screen
- Open `ui/src/pages/auth/LoginPage.tsx`. What happens when you click the login button?
- Find the `login` function it calls, in `ui/src/utils/api/auth.ts`. What are the method and path?

### Task 2: Watch the message
- If you have the app running, open your browser's developer tools, go to the Network tab and log in with a test account
- What is in the request body? What status code comes back?

### Task 3: Follow it through the server
- Find the login route in `backend/routes/auth.py`
- Which schema checks the request? Which database table is queried?

### Task 4: Come back to the screen
- What does the server send back?
- What does the app do with the token?
- What does the user see if the password is wrong?

(You will compare your drawing with another team's)

## Next Steps

### Before Tuesday

Read the backend resources:

- [Intro to FastAPI](/resources/backend-01-fastapi-intro)
- [Decorators and Dependency Injection](/resources/backend-03-dependencies)
- [JWTs and Authentication](/resources/backend-04-jwt-auth)

### Tuesday

Backend deep dive - models, schemas, routes and authentication

### Homework

HW0 due next Wednesday (Jan 20) at 11:59PM
