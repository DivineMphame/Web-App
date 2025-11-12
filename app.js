// ===============================
// Task Manager App
// Author: Adelaide
// ===============================

// DOM Elements
const taskForm = document.getElementById('task-form');
const taskList = document.getElementById('task-list');
const totalTasks = document.getElementById('total-tasks');
const completedTasks = document.getElementById('completed-tasks');
const currentDate = document.getElementById('current-date');

// External Library (Day.js) - Display current date
currentDate.textContent = "Today's Date: " + dayjs().format('dddd, MMMM D, YYYY');

let tasks = []; // Array to store all task objects
let taskId = 1;

// ====== Function 1: Add Task ======
taskForm.addEventListener('submit', function (event) {
  event.preventDefault();

  const input = document.getElementById('task-input');
  const text = input.value.trim();

  try {
    if (text === '') {
      throw new Error('Task cannot be empty');
    }

    // Create new task object
    const task = {
      id: taskId++,
      text: text,
      completed: false,
      createdAt: dayjs().format('HH:mm:ss')
    };

    tasks.push(task);
    renderTasks();
    input.value = '';

  } catch (error) {
    alert(error.message);
  }
});

// ====== Function 2: Render Tasks to Screen ======
function renderTasks() {
  taskList.innerHTML = '';

  // Using Array.map() and forEach()
  tasks.map(task => {
    const li = document.createElement('li');
    li.classList.add('task-item');
    if (task.completed) li.classList.add('completed');
    li.textContent = `${task.id}. ${task.text} (Added at: ${task.createdAt})`;

    // Toggle completion
    li.addEventListener('click', () => toggleTask(task.id));
    // Delete task on right-click
    li.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      deleteTask(task.id);
    });

    taskList.appendChild(li);
  });

  updateStats();
}

// ====== Function 3: Toggle Task Completion ======
function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.completed = !task.completed;
    renderTasks();
  }
}

// ====== Function 4: Delete Task ======
function deleteTask(id) {
  // Filter out the deleted task
  tasks = tasks.filter(t => t.id !== id);
  renderTasks();
}

// ====== Function 5: Update Stats ======
function updateStats() {
  totalTasks.textContent = tasks.length;
  completedTasks.textContent = tasks.filter(t => t.completed).length;
}

// ====== Function 6: Recursive Countdown (Recursion Demo) ======
function countdown(num) {
  if (num <= 0) return;
  console.log(`Countdown: ${num}`);
  countdown(num - 1);
}
countdown(3); // Demo recursion

// ====== Function 7: Search Feature (Using filter()) ======
const searchBox = document.createElement('input');
searchBox.placeholder = 'Search tasks...';
searchBox.style.marginBottom = '10px';
taskForm.after(searchBox);

searchBox.addEventListener('keyup', () => {
  const term = searchBox.value.toLowerCase();
  const filtered = tasks.filter(task => task.text.toLowerCase().includes(term));
  renderFilteredTasks(filtered);
});

function renderFilteredTasks(filteredTasks) {
  taskList.innerHTML = '';
  filteredTasks.forEach(task => {
    const li = document.createElement('li');
    li.classList.add('task-item');
    li.textContent = `${task.id}. ${task.text} (Added at: ${task.createdAt})`;
    if (task.completed) li.classList.add('completed');
    taskList.appendChild(li);
  });
}

// ====== Function 8: Save Tasks to Local Storage ======
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// ====== Function 9: Load Tasks from Local Storage ======
function loadTasks() {
  const saved = JSON.parse(localStorage.getItem('tasks'));
  if (saved) {
    tasks = saved;
    taskId = tasks.length ? tasks[tasks.length - 1].id + 1 : 1;
    renderTasks();
  }
}

// ====== Function 10: Periodic Save (Set Interval + Arrow Function) ======
setInterval(() => {
  saveTasks();
}, 5000); // save every 5 seconds

// Initial load
loadTasks();