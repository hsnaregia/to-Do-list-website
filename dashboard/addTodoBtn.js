const addButton = document.getElementById('add-todo-btn');
const todoList = document.getElementById('todo-list');
const STORAGE_KEY = 'todo-iii-tasks';

function readTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

let tasks = readTasks();

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  updateCounter();
}

function updateCounter() {
  let counter = document.getElementById('todo-counter');
  if (!counter) {
    counter = document.createElement('p');
    counter.id = 'todo-counter';
    todoList.before(counter);
  }
  const completed = tasks.filter((task) => task.completed).length;
  counter.textContent = `${completed} / ${tasks.length} tasks completed`;
  todoList.style.maxHeight = tasks.length > 5 ? '70vh' : 'none';
  todoList.style.overflowY = tasks.length > 5 ? 'auto' : 'visible';
}

function renderTasks() {
  todoList.replaceChildren();

  tasks.forEach((task) => {
    const row = document.createElement('div');
    row.className = 'todo-item';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.setAttribute('aria-label', 'Mark task as complete');
    checkbox.addEventListener('change', () => {
      task.completed = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    const text = document.createElement('span');
    text.contentEditable = 'true';
    text.textContent = task.text;
    text.className = 'todo-text';
    text.style.textDecoration = task.completed ? 'line-through' : 'none';
    text.addEventListener('blur', () => {
      const updatedText = text.textContent.trim();
      if (updatedText) task.text = updatedText;
      else text.textContent = task.text;
      saveTasks();
    });
    text.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        text.blur();
      }
    });

    const removeButton = document.createElement('button');
    removeButton.type = 'button';
    removeButton.textContent = 'Delete';
    removeButton.setAttribute('aria-label', `Delete ${task.text}`);
    removeButton.addEventListener('click', () => {
      tasks = tasks.filter((item) => item.id !== task.id);
      saveTasks();
      renderTasks();
    });

    row.append(checkbox, text, removeButton);
    todoList.appendChild(row);
  });

  updateCounter();
}

function addTodo() {
  const text = window.prompt('What do you need to do?')?.trim();
  if (!text) return;

  tasks.push({
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    text,
    completed: false,
  });
  saveTasks();
  renderTasks();
}

addButton.addEventListener('click', addTodo);
renderTasks();
