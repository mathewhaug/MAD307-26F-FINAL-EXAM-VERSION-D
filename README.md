# MAD 307 Final Exam - Version D (Windsor Tech Summit)

Starter project for the final exam.

## Getting started

```bash
npm install
ng serve
```

Open `http://localhost:4200/`.


## What is in the starter

| File | What it is |
| --- | --- |
| `src/app/session.ts` | `Session` interface |
| `src/app/session-store.ts` | `SessionStore` service with three hard-coded sessions |
| `src/app/session-list/` | `SessionList` page, path `''` |
| `src/app/session-detail/` | `SessionDetail` page, path `sessions/:id` |
| `src/app/registration-form/` | `RegistrationForm` page, path `register`, plain HTML form |
| `src/app/app.routes.ts` | the routes |

## API documentation

The API is read-only and only supports `GET` requests. No key or login is needed.

### Base URL

```
https://mad307.roadwork.ca/d
```

### Forming a request

Every request is the base URL, then the endpoint path. Every path ends in `.json`.

```
<base url> + <endpoint>
https://mad307.roadwork.ca/d + /sessions.json
```

### Endpoints

| Method | Endpoint | Returns |
| --- | --- | --- |
| GET | `/sessions.json` | all sessions, wrapped in a list response |
| GET | `/sessions/{id}.json` | one session. Replace `{id}` with the session's id |

#### GET /sessions.json

Full URL: `https://mad307.roadwork.ca/d/sessions.json`

The sessions are **not** returned as a plain array. They are inside `results`:

```json
{
  "count": 12,
  "results": [
    { "id": 1, "title": "Opening Keynote: Building for the Next Decade", ... },
    { "id": 2, "title": "Signals in Practice", ... }
  ]
}
```

| Field | Type | Notes |
| --- | --- | --- |
| `count` | number | how many sessions are in `results` |
| `results` | array of sessions | each item has the same shape as a single session below |

#### GET /sessions/{id}.json

Full URL for session 3: `https://mad307.roadwork.ca/d/sessions/3.json`

This returns one session object on its own, with no wrapper:

```json
{
  "id": 1,
  "title": "Opening Keynote: Building for the Next Decade",
  "track": "Keynote",
  "room": "Main Hall",
  "startTime": "2027-04-15T09:00:00",
  "durationMinutes": 60,
  "speakers": [
    "Dana Whitfield"
  ],
  "level": "All",
  "seatsLeft": 120,
  "description": "A look at where web and mobile development are heading and what that means for new developers."
}
```

| Field | Type | Notes |
| --- | --- | --- |
| `id` | number | 1 to 12 |
| `title` | string |  |
| `track` | string | for example `Web`, `Mobile` or `Keynote` |
| `room` | string |  |
| `startTime` | string | date and time, for example `2027-04-15T09:00:00` |
| `durationMinutes` | number | length in minutes |
| `speakers` | array of strings | can be empty |
| `level` | string | `Beginner`, `Intermediate`, `Advanced` or `All` |
| `seatsLeft` | number | `0` means full |
| `description` | string |  |

### Errors

An id that does not exist, for example `/sessions/99.json`, returns status **404**.

### Tip

Paste any of the URLs above into your browser to see the real data before you write code.
