const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const statusMsg = document.getElementById("status-msg");
const errorMsg = document.getElementById("error-msg");

export function showStatus(message) {
  statusMsg.textContent = message;
}

export function showFormError(message) {
  errorMsg.textContent = message;
}

export function renderTasks(tasks) {
  taskList.innerHTML = "";

  
  const completedCount = tasks.filter((task) => task.completed).length;
  taskCount.textContent = `${completedCount} of ${tasks.length} completed`;


  if (tasks.length === 0) {
    showStatus("No tasks available. Add one above!");
    return;
  }

  showStatus("");

  
  tasks.forEach((task) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = task.title;
    span.className = task.completed ? "task-title completed" : "task-title";

    const actions = document.createElement("div");
    actions.className = "actions";

    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = task.completed ? "Undo" : "Done";
    toggleBtn.dataset.id = task.id;
    toggleBtn.dataset.action = "toggle";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.dataset.id = task.id;
    deleteBtn.dataset.action = "delete";

    actions.append(toggleBtn, deleteBtn);
    li.append(span, actions);
    taskList.appendChild(li);
  });
}