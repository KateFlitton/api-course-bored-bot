# API Course - Bored Bot 🤖

A simple bot that fetches random activity suggestions using the [Bored API](https://bored-api.appbrewery.com/).

Built to practice core API skills: `fetch`, `async/await`, and JSON parsing.

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or later (for built-in `fetch` support)

## How to Run

```bash
node boredBot.js
```

Each run fetches a new random activity suggestion!

## Key Concepts

| Concept       | What it does                      |
| ------------- | --------------------------------- |
| `fetch()`     | Makes an HTTP request to the API  |
| `async/await` | Handles the asynchronous response |
| `.json()`     | Parses the response body as JSON  |
| `try/catch`   | Handles errors gracefully         |

## API Used

- **Bored API**: `https://bored-api.appbrewery.com/random`
- Returns a random activity with type, participants, price, and accessibility info.
