'use strict';

// --- Task storage ---

const STORAGE_KEY = 'wta_tasks';

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch (e) {
    return [];
  }
}

function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// --- Pure filter function ---

function filterTasks(tasks, filter) {
  if (filter === 'all') return tasks.slice();
  return tasks.filter(t => t.status === filter);
}

// --- ID generation ---

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

// --- State ---

let tasks = loadTasks();
let currentFilter = 'all';
let lastCity = null;

// --- Weather ---

const citySelect = document.getElementById('city-select');
const fetchBtn = document.getElementById('fetch-btn');
const weatherStatus = document.getElementById('weather-status');
const weatherResult = document.getElementById('weather-result');
const weatherError = document.getElementById('weather-error');
const errorMsg = document.getElementById('error-msg');
const retryBtn = document.getElementById('retry-btn');
const wCity = document.getElementById('w-city');
const wTemp = document.getElementById('w-temp');
const wCondition = document.getElementById('w-condition');
const wHumidity = document.getElementById('w-humidity');

function showLoading() {
  weatherStatus.textContent = 'Loading...';
  weatherResult.classList.add('hidden');
  weatherError.classList.add('hidden');
}

function showWeatherData(data) {
  weatherStatus.textContent = '';
  wCity.textContent = data.city;
  wTemp.textContent = data.temperature + ' ' + (data.unit || 'C');
  wCondition.textContent = data.condition;
  wHumidity.textContent = data.humidity + '%';
  weatherResult.classList.remove('hidden');
  weatherError.classList.add('hidden');
}

function showWeatherError(msg) {
  weatherStatus.textContent = '';
  errorMsg.textContent = msg;
  weatherError.classList.remove('hidden');
  weatherResult.classList.add('hidden');
}

async function fetchWeather(city) {
  lastCity = city;
  showLoading();
  try {
    const res = await fetch('http://localhost:8000/weather?city=' + encodeURIComponent(city));
    if (!res.ok) {
      throw new Error('Server returned ' + res.status);
    }
    const text = await res.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch (e) {
      throw new Error('Invalid JSON in response');
    }
    if (!data.city || data.temperature === undefined) {
      throw new Error('Unexpected response format');
    }
    showWeatherData(data);
  } catch (err) {
    showWeatherError(err.message || 'Failed to fetch weather');
  }
}

fetchBtn.addEventListener('click', () => {
  fetchWeather(citySelect.value);
});

retryBtn.addEventListener('click', () => {
  if (lastCity) fetchWeather(lastCity);
});

// --- Tasks ---

const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskValidation = document.getElementById('task-validation');
const taskList = document.getElementById('task-list');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderTasks() {
  const filtered = filterTasks(tasks, currentFilter);
  taskList.innerHTML = '';
  if (filtered.length === 0) {
    const li = document.createElement('li');
    li.className = 'task-item';
    const span = document.createElement('span');
    span.className = 'task-name';
    span.textContent = 'No tasks.';
    li.appendChild(span);
    taskList.appendChild(li);
    return;
  }
  filtered.forEach(task => {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.status === 'completed' ? ' completed' : '');
    li.dataset.id = task.id;

    const nameSpan = document.createElement('span');
    nameSpan.className = 'task-name';
    nameSpan.textContent = task.name; // XSS safe

    const statusSpan = document.createElement('span');
    statusSpan.className = 'task-status';
    statusSpan.textContent = task.status;

    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'toggle-btn';
    toggleBtn.textContent = task.status === 'open' ? 'Complete' : 'Reopen';
    toggleBtn.addEventListener('click', () => toggleTask(task.id));

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => deleteTask(task.id));

    li.appendChild(nameSpan);
    li.appendChild(statusSpan);
    li.appendChild(toggleBtn);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

function addTask(name) {
  const trimmed = name.trim();
  if (!trimmed) {
    taskValidation.classList.remove('hidden');
    return;
  }
  taskValidation.classList.add('hidden');
  const task = {
    id: generateId(),
    name: trimmed,
    status: 'open'
  };
  tasks.push(task);
  saveTasks(tasks);
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map(t => {
    if (t.id === id) {
      return Object.assign({}, t, { status: t.status === 'open' ? 'completed' : 'open' });
    }
    return t;
  });
  saveTasks(tasks);
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks(tasks);
  renderTasks();
}

addTaskBtn.addEventListener('click', () => {
  addTask(taskInput.value);
  taskInput.value = '';
});

taskInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    addTask(taskInput.value);
    taskInput.value = '';
  }
});

taskInput.addEventListener('input', () => {
  if (taskInput.value.trim()) {
    taskValidation.classList.add('hidden');
  }
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

// Initial render
renderTasks();
