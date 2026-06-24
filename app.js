const STORAGE_KEY = "todos-v1";

const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const emptyState = document.getElementById("empty-state");
const clearCompletedBtn = document.getElementById("clear-completed");
const filterButtons = document.querySelectorAll(".filter");

let todos = loadTodos();
let currentFilter = "all";

function loadTodos() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function addTodo(text) {
  const trimmed = text.trim();
  if (!trimmed) return;
  todos.unshift({
    id: Date.now().toString(),
    text: trimmed,
    completed: false
  });
  saveTodos();
  renderTodos();
}

function toggleTodo(id) {
  todos = todos.map(todo =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  saveTodos();
  renderTodos();
}

function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  saveTodos();
  renderTodos();
}

function editTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (!todo) return;
  const updated = prompt("Edit task:", todo.text);
  if (updated === null) return;
  const trimmed = updated.trim();
  if (!trimmed) return;
  todo.text = trimmed;
  saveTodos();
  renderTodos();
}

function clearCompleted() {
  todos = todos.filter(todo => !todo.completed);
  saveTodos();
  renderTodos();
}

function setFilter(filter) {
  currentFilter = filter;
  filterButtons.forEach(btn => btn.classList.toggle("active", btn.dataset.filter === filter));
  renderTodos();
}

function getFilteredTodos() {
  if (currentFilter === "active") return todos.filter(todo => !todo.completed);
  if (currentFilter === "completed") return todos.filter(todo => todo.completed);
  return todos;
}

function renderTodos() {
  const filtered = getFilteredTodos();
  list.innerHTML = "";

  emptyState.style.display = filtered.length ? "none" : "block";

  filtered.forEach(todo => {
    const li = document.createElement("li");
    li.className = "todo-item";
    li.innerHTML = `
      <div class="todo-left">
        <input type="checkbox" ${todo.completed ? "checked" : ""} />
        <span class="todo-text ${todo.completed ? "completed" : ""}">${todo.text}</span>
      </div>
      <div class="todo-actions">
        <button class="edit">Edit</button>
        <button class="delete">Delete</button>
      </div>
    `;

    const checkbox = li.querySelector("input");
    const editBtn = li.querySelector(".edit");
    const deleteBtn = li.querySelector(".delete");

    checkbox.addEventListener("change", () => toggleTodo(todo.id));
    editBtn.addEventListener("click", () => editTodo(todo.id));
    deleteBtn.addEventListener("click", () => deleteTodo(todo.id));

    list.appendChild(li);
  });
}

form.addEventListener("submit", e => {
  e.preventDefault();
  addTodo(input.value);
  input.value = "";
  input.focus();
});

clearCompletedBtn.addEventListener("click", clearCompleted);

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => setFilter(btn.dataset.filter));
});

renderTodos();