// My To-Do List — tasks persist in localStorage.
const STORAGE_KEY = 'my-to-do-lists:v1';
const listEl = document.getElementById('list');
const inputEl = document.getElementById('input');
const formEl = document.getElementById('add-form');

function seedTasks() {
  return Array.from(listEl.querySelectorAll('li')).map((li) => ({
    text: li.textContent.trim(),
    checked: li.classList.contains('checked'),
  }));
}

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved)) return saved;
  } catch (e) { /* fall through to seed */ }
  return seedTasks();
}

let tasks = loadTasks();

function saveTasks() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); } catch (e) { /* storage unavailable */ }
}

function render() {
  listEl.replaceChildren();
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    if (task.checked) li.classList.add('checked');
    li.dataset.index = index;
    li.appendChild(document.createTextNode(task.text));
    const span = document.createElement('span');
    span.className = 'close';
    span.textContent = '\u00D7';
    span.setAttribute('aria-label', 'Delete task');
    li.appendChild(span);
    listEl.appendChild(li);
  });
}

function addTask() {
  const text = inputEl.value.trim();
  if (!text) {
    alert('You have to write something... and then click on \'Add\' button!!!');
    inputEl.focus();
    return;
  }
  tasks.push({ text, checked: false });
  saveTasks();
  render();
  inputEl.value = '';
  inputEl.focus();
}

// Add via button or Enter key (form submit covers both).
formEl.addEventListener('submit', (event) => {
  event.preventDefault();
  addTask();
});

// Toggle checked / delete via one delegated handler.
listEl.addEventListener('click', (event) => {
  const li = event.target.closest('li');
  if (!li) return;
  const index = Number(li.dataset.index);
  if (event.target.classList.contains('close')) {
    tasks.splice(index, 1);
  } else {
    tasks[index].checked = !tasks[index].checked;
  }
  saveTasks();
  render();
});

render();
