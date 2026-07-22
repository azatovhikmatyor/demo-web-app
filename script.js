// --- Counter with increment / decrement / reset, persisted in localStorage ---
const COUNT_KEY = 'demo-web-app:count';
const THEME_KEY = 'demo-web-app:theme';
const TODOS_KEY = 'demo-web-app:todos';

let count = Number(localStorage.getItem(COUNT_KEY)) || 0;
const countEl = document.getElementById('count');
const clickButton = document.getElementById('clickButton');
const decrementButton = document.getElementById('decrementButton');
const resetButton = document.getElementById('resetButton');

function renderCount() {
    countEl.textContent = count;
    localStorage.setItem(COUNT_KEY, String(count));
}

clickButton.addEventListener('click', () => {
    count += 1;
    renderCount();
});

decrementButton.addEventListener('click', () => {
    count -= 1;
    renderCount();
});

resetButton.addEventListener('click', () => {
    count = 0;
    renderCount();
});

renderCount();

// --- Light / dark theme toggle, persisted in localStorage ---
const themeToggle = document.getElementById('themeToggle');

function applyTheme(theme) {
    document.body.classList.toggle('dark', theme === 'dark');
    themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
}

const savedTheme = localStorage.getItem(THEME_KEY) ||
    (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
    const nextTheme = document.body.classList.contains('dark') ? 'light' : 'dark';
    applyTheme(nextTheme);
    localStorage.setItem(THEME_KEY, nextTheme);
});

// --- To-do list, persisted in localStorage ---
const todoForm = document.getElementById('todoForm');
const todoInput = document.getElementById('todoInput');
const todoList = document.getElementById('todoList');

let todos = JSON.parse(localStorage.getItem(TODOS_KEY) || '[]');

function saveTodos() {
    localStorage.setItem(TODOS_KEY, JSON.stringify(todos));
}

function renderTodos() {
    todoList.innerHTML = '';
    todos.forEach((todo, index) => {
        const item = document.createElement('li');
        item.className = 'todo-item' + (todo.done ? ' done' : '');

        const label = document.createElement('label');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = todo.done;
        checkbox.addEventListener('change', () => {
            todos[index].done = checkbox.checked;
            saveTodos();
            renderTodos();
        });

        const text = document.createElement('span');
        text.textContent = todo.text;

        label.appendChild(checkbox);
        label.appendChild(text);

        const deleteButton = document.createElement('button');
        deleteButton.type = 'button';
        deleteButton.className = 'todo-delete';
        deleteButton.setAttribute('aria-label', `Delete task: ${todo.text}`);
        deleteButton.textContent = '×';
        deleteButton.addEventListener('click', () => {
            todos.splice(index, 1);
            saveTodos();
            renderTodos();
        });

        item.appendChild(label);
        item.appendChild(deleteButton);
        todoList.appendChild(item);
    });
}

todoForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = todoInput.value.trim();
    if (!text) {
        return;
    }
    todos.push({ text, done: false });
    saveTodos();
    renderTodos();
    todoInput.value = '';
    todoInput.focus();
});

renderTodos();
