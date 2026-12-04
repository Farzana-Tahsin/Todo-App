# To-Do Application

A simple To-Do web application built with plain HTML, CSS, and JavaScript that lets users view, add, complete, and delete tasks in memory.

## API Used
- JSONPlaceholder (`https://jsonplaceholder.typicode.com/todos?_limit=10`)

## File Structure & Responsibilities
- `js/api.js`: Fetches the initial list of tasks from the public API.
- `js/ui.js`: Handles all DOM updates, rendering the task list, task counter, and status/error messages.
- `js/main.js`: Connects `api.js` and `ui.js`, manages the in-memory state array, and handles user events.