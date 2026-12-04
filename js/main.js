import { fetchTasks } from "./api.js";
import { renderTasks, showStatus, showFormError } from "./ui.js";

let tasks = [];

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");


async function init() {
  showStatus("Loading tasks...");
  try {
    tasks = await fetchTasks();
    renderTasks(tasks);
  } catch (error) {
    showStatus("Failed to load tasks. Please check your internet and refresh.");
  }
}


taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = taskInput.value.trim();

  if (title === "") {
    showFormError("Task title cannot be empty.");
    return;
  }

  showFormError("");

  const newTask = {
    id: Date.now(),
    title: title,
    completed: false,
  };

  tasks.unshift(newTask);
  taskInput.value = "";
  renderTasks(tasks);
});

taskList.addEventListener("click", (event) => {
  const action = event.target.dataset.action;
  if (!action) return;

  const id = Number(event.target.dataset.id);

  if (action === "toggle") {
    tasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
  }

  if (action === "delete") {
    tasks = tasks.filter((task) => task.id !== id);
  }

  renderTasks(tasks);
});

init();