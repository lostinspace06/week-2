# Weather & Task App

A simple interactive app built with vanilla JavaScript, HTML, CSS and a local Python server.

## How to run

1. Make sure Python 3 is installed.
2. Open a terminal in this folder.
3. Run: `python server.py`
4. Open your browser and go to `http://localhost:8000`.

No npm, no build step, no dependencies beyond Python 3 stdlib.

## Dependencies

- Python 3 (stdlib only: `http.server`, `json`, `socketserver`, `urllib.parse`, `os`)
- A modern web browser
- No external packages, no API keys

## How simulated weather works

There is no real weather API. The app fetches data from the local Python server, which reads from JSON files in the `fixtures/` folder. This means it works fully offline. Two valid fixtures are provided (`weather_london.json`, `weather_new_york.json`), plus a malformed fixture (`weather_malformed.json`) that contains invalid JSON, used to test the error state.

To test the error state, select "Malformed (test)" from the city dropdown. The server sends the file as-is; the browser fails to parse it and shows the error message with a Retry button.

## Why two tasks can share a name but not an ID

A task's **name** is user-supplied text describing what needs to be done. The same job can logically appear more than once (e.g., "Review notes" on two different days). Preventing duplicate names would reject valid input.

A task's **ID** is the system's internal handle to a specific record. If two records shared an ID, any operation that targets "the task with this ID" (toggle, delete) could act on the wrong one or both at once. IDs must be unique so every operation is unambiguous.

## Test table

See [tests/test_table.md](tests/test_table.md) for the full test table.

## Key observations

1. Keeping the filter as a pure function (`filterTasks`) that returns a new array makes it easy to test and reason about — the original `tasks` array is never mutated.
2. Using `textContent` instead of `innerHTML` for user-entered data prevents XSS without any extra library.
3. Wrapping `localStorage.getItem` + `JSON.parse` in a `try/catch` and falling back to an empty array makes the app resilient to corrupted storage without crashing.
