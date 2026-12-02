const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const totalCount = document.querySelector("#total-count");
const pendingCount = document.querySelector("#pending-count");
const emptyState = document.querySelector("#empty-state");
const formMessage = document.querySelector("#form-message");
let nextTaskId = 1;
const tasks = [];

function updateSummary() {
  const pending = tasks.filter((task) => !task.completed).length;

  totalCount.textContent = String(tasks.length);
  pendingCount.textContent = String(pending);
  emptyState.hidden = tasks.length > 0;
}

function renderTasks() {
  taskList.replaceChildren();

  for (const task of tasks) {
    const item = document.createElement("li");
    item.className = `task-item${task.completed ? " is-complete" : ""}`;
    item.dataset.taskId = String(task.id);

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;

    const toggleButton = document.createElement("button");
    toggleButton.className = "task-action complete-button";
    toggleButton.type = "button";
    toggleButton.dataset.action = "toggle";
    toggleButton.textContent = task.completed ? "恢復未完成" : "標記完成";
    toggleButton.setAttribute("aria-pressed", String(task.completed));

    const deleteButton = document.createElement("button");
    deleteButton.className = "task-action delete-button";
    deleteButton.type = "button";
    deleteButton.dataset.action = "delete";
    deleteButton.textContent = "刪除";
    deleteButton.setAttribute("aria-label", `刪除：${task.text}`);

    item.append(text, toggleButton, deleteButton);
    taskList.append(item);
  }

  updateSummary();
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = taskInput.value.trim();

  if (!text) {
    formMessage.textContent = "請輸入待辦事項後再新增。";
    taskInput.focus();
    return;
  }

  tasks.push({ id: nextTaskId++, text, completed: false });
  taskInput.value = "";
  formMessage.textContent = "";
  renderTasks();
  taskInput.focus();
});

taskInput.addEventListener("input", () => {
  if (taskInput.value.trim()) {
    formMessage.textContent = "";
  }
});

taskList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const item = button.closest("[data-task-id]");
  const taskIndex = tasks.findIndex((task) => task.id === Number(item.dataset.taskId));
  if (taskIndex === -1) return;

  if (button.dataset.action === "toggle") {
    tasks[taskIndex].completed = !tasks[taskIndex].completed;
  } else if (button.dataset.action === "delete") {
    tasks.splice(taskIndex, 1);
  }

  renderTasks();
});

updateSummary();